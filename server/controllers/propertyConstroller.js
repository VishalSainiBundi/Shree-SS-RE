const message = require("../helper/message")
const Propertymodel=require("../models/propertModel")
const Usermodel=require("../models/userModel")
const path = require("path");
const fs = require("fs/promises");
const { uploadToCloudinary, deleteFromCloudinary } = require("../services/cloudinaryService");

const toBoolean = (value, current) => {
  if (value === undefined || value === null || value === "") return current
  if (value === true || value === "true") return true
  if (value === false || value === "false") return false
  return current
}

const isImageFile = (file) => Boolean(
  file &&
  file.size > 0 && file.size <= 10 * 1024 * 1024 &&
  /^image\//i.test(file.mimetype || "") &&
  /\.(png|jpe?g|gif|webp|avif|bmp|tiff?)$/i.test(file.name || "")
)
const isVideoFile = (file) => Boolean(
  file &&
  file.size > 0 && file.size <= 100 * 1024 * 1024 &&
  /^video\//i.test(file.mimetype || "") &&
  /\.(mp4|webm|mov|m4v|ogv)$/i.test(file.name || "")
)
const asFileArray = (files) => files ? (Array.isArray(files) ? files : [files]) : [];
const removeUploadedMedia = async (assets) => Promise.allSettled(
  assets.map((asset) => deleteFromCloudinary(asset.publicId, asset.resourceType))
);
const removeLegacyLocalFile = async (value) => {
  if (!value || /^https?:\/\//i.test(value)) return;
  const base = path.resolve(__dirname, "../public/img/property/front_image");
  const target = path.resolve(base, path.basename(value));
  if (path.dirname(target) !== base) return;
  try { await fs.unlink(target); } catch (error) { if (error.code !== "ENOENT") throw error; }
}

// PUBLIC listing endpoint: only Active properties are ever returned.
const get=async (req,res)=>{
try{
  const data=  await Propertymodel.find({ status: true }).select("-owner -owner_email")
const imgUrl=`${req.protocol}://${req.get("host")}/img/property/`
  res.send({
    imgUrl,
    data,
    msg:"sucess",
    flag:0
  })
}catch (error){
console.log(error)
res.send(message.error)
}
}

// Authenticated account listing: return all properties assigned to the current agent or owner.
const getMyProperties = async (req, res) => {
  const account = req.authenticatedUser;
  if (!account || !["Agent", "Property Owner"].includes(account.type)) {
    return res.status(403).json({ flag: 1, message: "Agent or property owner access is required." });
  }
  try {
    const escapeRegex = (value) => String(value || "").trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const name = escapeRegex(account.name);
    let data = [];
    if (account.type === "Agent" && name) data = await Propertymodel.find({ agent: new RegExp(`^${name}$`, "i") });
    else if (account.type === "Property Owner") {
      const email = escapeRegex(account.email);
      const match = [];
      if (email) match.push({ owner_email: new RegExp(`^${email}$`, "i") });
      if (name) match.push({ owner_email: { $in: ["", null] }, owner: new RegExp(`^${name}$`, "i") });
      if (match.length) data = await Propertymodel.find({ $or: match });
    }
    const imgUrl = `${req.protocol}://${req.get("host")}/img/property/`;
    return res.json({ flag: 0, imgUrl, data });
  } catch (error) {
    console.error("Could not load account properties:", error.message);
    return res.status(500).json({ flag: 1, message: "Could not load your properties." });
  }
};
// ADMIN listing endpoint: returns every property, Active and Inactive.
const getAll=async (req,res)=>{
try{
  const data=  await Propertymodel.find()
const imgUrl=`${req.protocol}://${req.get("host")}/img/property/`
  res.send({
    imgUrl,
    data,
    msg:"sucess",
    flag:0
  })
}catch (error){
console.log(error)
res.send(message.error)
}
}

// PUBLIC single property endpoint: Inactive properties are treated as not available.
const getSingle=async (req,res)=>{
try{
  const data= await Propertymodel.findOne({ _id: req.params.id, status: true }).select("-owner -owner_email")
  if(!data){
    return res.status(404).send(message.property_not_available)
  }
  const imgUrl=`${req.protocol}://${req.get("host")}/img/property/`
  res.send({
    imgUrl,
    data,
    msg:"sucess",
    flag:0
  })
}catch (error){
console.log(error.message)
res.status(404).send(message.property_not_available)
}
}

const create = async (req, res) => {
  const data = req.body;
  const uploadedAssets = [];

  try {
    const frontFile = req.files?.front_image;
    const otherFiles = asFileArray(req.files?.other_images);
    const videoFiles = asFileArray(req.files?.property_video);
    if (!frontFile) return res.status(400).send({ message: "Main property image is required.", flag: 1 });
    if (!isImageFile(frontFile)) return res.status(400).send({ message: "Main property file must be an image.", flag: 1 });
    if (otherFiles.length > 3 || otherFiles.some((file) => !isImageFile(file))) {
      return res.status(400).send({ message: "Upload up to 3 additional image files.", flag: 1 });
    }
    if (videoFiles.length > 1 || videoFiles.some((file) => !isVideoFile(file))) {
      return res.status(400).send({ message: "Upload one supported property video file.", flag: 1 });
    }

    // duplicate location check (any status, so inactive listings also block repeats)
    const normalize = (value) => String(value || "").normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase()
    const targetState = normalize(data.state)
    const targetCity = normalize(data.city)
    const targetLocation = normalize(data.location)
    const listedProperties = await Propertymodel.find({}, "state city location")
    const duplicate = listedProperties.some((item) =>
      normalize(item.state) === targetState &&
      normalize(item.city) === targetCity &&
      normalize(item.location) === targetLocation
    )
    if (duplicate) {
      return res.send(message.property_exists)
    }

    const signedInOwner = req.authenticatedUser?.type === "Property Owner" ? req.authenticatedUser : null;
    const ownerEmail = String(signedInOwner?.email || data.owner_email || "").trim().toLowerCase();
    if (ownerEmail) {
      const ownerAccount = signedInOwner || await Usermodel.findOne({
        email: ownerEmail,
        type: "Property Owner",
        status: true,
        verify: true,
      }).select("name email");
      if (!ownerAccount || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail)) {
        return res.status(400).send({ message: "Choose a verified property owner account email.", flag: 1 });
      }
    }

    const frontUpload = await uploadToCloudinary(frontFile, "image");
    uploadedAssets.push({ publicId: frontUpload.publicId, resourceType: "image" });
    const otherUploads = [];
    for (const file of otherFiles) {
      const upload = await uploadToCloudinary(file, "image");
      uploadedAssets.push({ publicId: upload.publicId, resourceType: "image" });
      otherUploads.push(upload);
    }
    let videoUpload = null;
    if (videoFiles[0]) {
      videoUpload = await uploadToCloudinary(videoFiles[0], "video");
      uploadedAssets.push({ publicId: videoUpload.publicId, resourceType: "video" });
    }

    // create property (public submissions always start Active)
    const Property = await Propertymodel.create({
      name: data.name,
      price: data.price,
      location: data.location,
      state: data.state,
      front_image: frontUpload.url,
      front_image_public_id: frontUpload.publicId,
      other_image: otherUploads.map((upload) => upload.url),
      other_image_public_ids: otherUploads.map((upload) => upload.publicId),
      property_video: videoUpload?.url || "",
      property_video_public_id: videoUpload?.publicId || "",
      description: data.description,
      agent: data.agent,
      city: data.city,
      type: data.type,
      owner: signedInOwner?.name || data.owner,
      owner_email: ownerEmail,
      propertyType: data.propertyType,
      area: data.area,
      bad: data.bad,
      bath: data.bath,
      status: true,
    });

    res.status(201).send({ ...message.create, data: Property });

  } catch (error) {
    console.log(error.message);
    if (uploadedAssets.length) await removeUploadedMedia(uploadedAssets);
    res.status(503).send({ message: error.message || message.error.msg, flag: 1 });
  }
};

const delet =async (req,res)=>{
try{
const id=req.params.id
const property = await Propertymodel.findById(id)
if (!property) return res.status(404).send(message.NotData)

const cloudAssets = [
  property.front_image_public_id && { publicId: property.front_image_public_id, resourceType: "image" },
  ...(property.other_image_public_ids || []).map((publicId) => publicId && ({ publicId, resourceType: "image" })),
  property.property_video_public_id && { publicId: property.property_video_public_id, resourceType: "video" },
].filter(Boolean)
const deletedAssets = await Promise.allSettled(cloudAssets.map((asset) => deleteFromCloudinary(asset.publicId, asset.resourceType)))
const deletionError = deletedAssets.find((result) => result.status === "rejected")
if (deletionError) return res.status(502).send({ message: deletionError.reason.message, flag: 1 })

await Propertymodel.findByIdAndDelete(id)
if (!property.front_image_public_id) await removeLegacyLocalFile(property.front_image)
for (let index = 0; index < (property.other_image || []).length; index += 1) {
  if (!property.other_image_public_ids?.[index]) await removeLegacyLocalFile(property.other_image[index])
}
if (property.property_video && !property.property_video_public_id) await removeLegacyLocalFile(property.property_video)
res.send(message.Data_delete)

}catch(error){
    console.log(error.message)

    res.send(message.error)

}
}

const update = async (req, res) => {
  const data = req.body;
  const uploadedAssets = [];
  try {
    const property = await Propertymodel.findById(req.params.id);
    if (!property) return res.status(404).send(message.NotData);

    const frontFile = req.files?.front_image_file;
    const otherFiles = asFileArray(req.files?.other_images);
    const videoFiles = asFileArray(req.files?.property_video);
    if (frontFile && !isImageFile(frontFile)) return res.status(400).send({ message: "Main property file must be an image.", flag: 1 });
    if (otherFiles.length > 3 || otherFiles.some((file) => !isImageFile(file))) {
      return res.status(400).send({ message: "Upload up to 3 additional image files.", flag: 1 });
    }
    if (videoFiles.length > 1 || videoFiles.some((file) => !isVideoFile(file))) {
      return res.status(400).send({ message: "Upload one supported property video file.", flag: 1 });
    }

    let desiredOtherImages = property.other_image || [];
    if (data.other_image !== undefined) {
      try { desiredOtherImages = JSON.parse(data.other_image || "[]"); }
      catch { return res.status(400).send({ message: "Additional image list is invalid.", flag: 1 }); }
      if (!Array.isArray(desiredOtherImages) || desiredOtherImages.some((image) => typeof image !== "string")) {
        return res.status(400).send({ message: "Additional image list is invalid.", flag: 1 });
      }
    }
    desiredOtherImages = desiredOtherImages.filter(Boolean);
    if (desiredOtherImages.length + otherFiles.length > 3) {
      return res.status(400).send({ message: "A property can have up to 3 additional images.", flag: 1 });
    }

    const oldFront = { url: property.front_image, publicId: property.front_image_public_id || "" };
    const oldOthers = property.other_image || [];
    const oldOtherIds = property.other_image_public_ids || [];
    const oldVideo = { url: property.property_video || "", publicId: property.property_video_public_id || "" };
    const keptOtherIds = [];
    const consumedIndexes = new Set();
    for (const image of desiredOtherImages) {
      const oldIndex = oldOthers.findIndex((oldImage, index) => oldImage === image && !consumedIndexes.has(index));
      if (oldIndex >= 0) {
        consumedIndexes.add(oldIndex);
        keptOtherIds.push(oldOtherIds[oldIndex] || "");
      } else {
        keptOtherIds.push("");
      }
    }

    let frontUpload = null;
    if (frontFile) {
      frontUpload = await uploadToCloudinary(frontFile, "image");
      uploadedAssets.push({ publicId: frontUpload.publicId, resourceType: "image" });
    }
    const newOtherUploads = [];
    for (const file of otherFiles) {
      const upload = await uploadToCloudinary(file, "image");
      uploadedAssets.push({ publicId: upload.publicId, resourceType: "image" });
      newOtherUploads.push(upload);
    }
    let videoUpload = null;
    if (videoFiles[0]) {
      videoUpload = await uploadToCloudinary(videoFiles[0], "video");
      uploadedAssets.push({ publicId: videoUpload.publicId, resourceType: "video" });
    }

    const nextFront = frontUpload?.url || data.front_image || oldFront.url;
    const nextFrontId = frontUpload?.publicId || (nextFront === oldFront.url ? oldFront.publicId : "");
    const nextOtherImages = [
      ...desiredOtherImages,
      ...newOtherUploads.map((upload) => upload.url),
    ];
    const nextOtherIds = [
      ...keptOtherIds,
      ...newOtherUploads.map((upload) => upload.publicId),
    ];
    const removeVideo = data.remove_property_video === "true";
    const nextVideo = videoUpload?.url || (removeVideo ? "" : property.property_video || "");
    const nextVideoId = videoUpload?.publicId || (removeVideo ? "" : oldVideo.publicId);

    property.name = data.name ?? property.name;
    property.price = data.price ?? property.price;
    property.location = data.location ?? property.location;
    property.type = data.type ?? property.type;
    property.state = data.state ?? property.state;
    property.city = data.city ?? property.city;
    property.propertyType = data.propertyType ?? property.propertyType;
    property.agent = data.agent ?? property.agent;
    property.owner = data.owner ?? property.owner;
    property.area = data.area ?? property.area;
    property.bad = data.bad ?? property.bad;
    property.bath = data.bath ?? property.bath;
    property.front_image = nextFront;
    property.front_image_public_id = nextFrontId;
    property.other_image = nextOtherImages;
    property.other_image_public_ids = nextOtherIds;
    property.property_video = nextVideo;
    property.property_video_public_id = nextVideoId;
    property.description = data.description ?? property.description;
    property.status = toBoolean(data.status, property.status);
    property.is_top = toBoolean(data.is_top, property.is_top);

    await property.save();
    uploadedAssets.length = 0;

    const removedAssets = [];
    if (oldFront.publicId && oldFront.publicId !== nextFrontId) removedAssets.push({ publicId: oldFront.publicId, resourceType: "image" });
    oldOtherIds.forEach((publicId) => { if (publicId && !nextOtherIds.includes(publicId)) removedAssets.push({ publicId, resourceType: "image" }); });
    if (oldVideo.publicId && oldVideo.publicId !== nextVideoId) removedAssets.push({ publicId: oldVideo.publicId, resourceType: "video" });
    await Promise.allSettled(removedAssets.map((asset) => deleteFromCloudinary(asset.publicId, asset.resourceType)));
    if (!oldFront.publicId && oldFront.url && oldFront.url !== nextFront) await removeLegacyLocalFile(oldFront.url);
    oldOthers.forEach((image, index) => {
      if (!oldOtherIds[index] && !nextOtherImages.includes(image)) removeLegacyLocalFile(image).catch(() => {});
    });
    if (!oldVideo.publicId && oldVideo.url && oldVideo.url !== nextVideo) await removeLegacyLocalFile(oldVideo.url);
    res.send({ ...message.Data_update, data: property });
  } catch (error) {
    console.log(error.message);
    if (uploadedAssets.length) await removeUploadedMedia(uploadedAssets);
    res.status(503).send({ message: error.message || message.error.msg, flag: 1 });
  }
}


// ADMIN only (route is guarded by requireAdmin): toggles Active/Inactive or Featured.
// Owners may edit only listings tied to their verified account.
const updateMine = async (req, res) => {
  const account = req.authenticatedUser;
  if (!account || account.type !== "Property Owner") {
    return res.status(403).json({ message: "Property owner access is required.", flag: 1 });
  }

  try {
    const property = await Propertymodel.findById(req.params.id).select("owner owner_email");
    if (!property) return res.status(404).send(message.NotData);

    const ownsByEmail = String(property.owner_email || "").trim().toLowerCase() === String(account.email || "").trim().toLowerCase();
    const ownsLegacyRecord = !property.owner_email && String(property.owner || "").trim().toLowerCase() === String(account.name || "").trim().toLowerCase();
    if (!ownsByEmail && !ownsLegacyRecord) {
      return res.status(403).json({ message: "You can edit only your own properties.", flag: 1 });
    }

    delete req.body.owner;
    delete req.body.owner_email;
    delete req.body.agent;
    delete req.body.is_top;

    return update(req, res);
  } catch (error) {
    console.error("Could not verify property ownership:", error.message);
    return res.status(500).json({ message: "Could not verify property ownership.", flag: 1 });
  }
}

const status=async (req,res)=>{
    const id=req.params.id
    const flag=req.body.flag
    const objKey={}
    try{
const data= await Propertymodel.findById(id)
if(!data){
    return res.send(message.NotData)
}
if(flag == 1){
    objKey.is_top=!data.is_top
}
else if(flag == 0){
    objKey.status=!data.status
}
else{
    return res.status(400).json({ msg:"Invalid status flag", flag:1 })
}
const updated=await Propertymodel.findByIdAndUpdate(
    {_id:id},
    objKey,
    {new:true}
)
res.send({
    ...message.status_update,
    data:{ status: updated.status, is_top: updated.is_top }
})

    }catch (error){
console.log(error.message)
res.send(message.error)
    }
}

module.exports={create,delet,update,updateMine,status,get,getAll,getSingle,getMyProperties}
