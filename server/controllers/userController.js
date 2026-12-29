
const Usermodel = require('../models/userModel')
const VistModel = require('../models/visitModel')
const Propertymodel = require('../models/propertModel')
const message = require('../helper/message')
const {decryptPassword} = require("../helper/password")
const bcryptjs = require("bcryptjs")
const crypto = require("crypto")
const { createAdminSessionToken, createUserSessionToken } = require("../helper/adminSession")
const { sendVerification, sendWelcomeEmail, sendVisitBookedEmail, sendContactEmail, sendAccountStatusEmail, sendPasswordResetEmail } = require("../middelwear/Email");
const EnquiryModel = require("../models/enquiryModel");
const { sendEnquiryEmails, emailPattern } = require("../middelwear/EnquiryEmail");

const passwordsMatch = async (password, storedPassword) => {
    try {
        // Existing accounts used reversible AES encryption. Keep them usable while
        // all newly-created and updated passwords use bcrypt hashes.
        if (storedPassword.startsWith("$2")) {
            return bcryptjs.compare(password, storedPassword)
        }

        return decryptPassword(storedPassword) === password
    } catch {
        return false
    }
}


const getUser = async (req, res) => {
    try {
        // PUBLIC endpoint: Inactive accounts must never be exposed here.
        const user = await Usermodel.find({ status: true }).select("name type email number status verify image state location is_top gender profession exprince dob address createdAt updatedAt")

        res.send({
            msg: "All members",
            flag: 0,
            user
        })
    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

// ADMIN endpoint: returns every account, Active and Inactive, for the admin panel.
const getUserAll = async (req, res) => {
    try {
        const user = await Usermodel.find().select("name type email number status verify image state location is_top gender profession exprince dob address createdAt updatedAt")

        res.send({
            msg: "All members",
            flag: 0,
            user
        })
    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const getAuthenticatedProfile = async (req, res) => {
    const requestedEmail = String(req.params.email || "").trim().toLowerCase();
    const sessionEmail = String(req.authenticatedUser?.email || "").trim().toLowerCase();
    const isSelf = requestedEmail === sessionEmail;
    const canLookupOwner = req.authenticatedUser?.type === "Agent";
    if (!sessionEmail || (!isSelf && !canLookupOwner)) {
        return res.status(403).json({ flag: 1, message: "You are not allowed to load this profile." });
    }
    try {
        const email = isSelf ? sessionEmail : requestedEmail;
        const filter = { email, status: true, verify: true };
        if (!isSelf) filter.type = "Property Owner";
        const projection = isSelf
            ? "name email type number gender dob state location address profession exprince image"
            : "name email state location";
        const user = await Usermodel.findOne(filter).select(projection);
        if (!user) return res.status(404).json({ flag: 1, message: "Profile not found." });
        return res.json({ flag: 0, user });
    } catch (error) {
        console.error("Profile lookup failed:", error.message);
        return res.status(500).json({ flag: 1, message: "Could not load profile details." });
    }
};

const login = async (req, res) => {
    const data = req.body

    try {
        const email = data.email?.trim().toLowerCase()
        const user = await Usermodel.findOne({ email })
        if (!user) {
            return res.status(401).json({ flag: 1, message: "Invalid email or password" })
        }

        const userPassword = await passwordsMatch(data.password, user.password)
        if (!userPassword) {
            return res.status(401).json({ flag: 1, message: "Invalid email or password" })
        }

        if (!user.verify) {
            return res.status(403).json({
                flag: 1,
                message: "Please verify your email before logging in",
                needsVerification: true
            })
        }

        if (!user.status) {
            return res.status(403).json({ flag: 1, message: "This account has been disabled" })
        }

        if (user.type === "Admin") {
            const adminLoginOtp = Math.floor(100000 + Math.random() * 900000).toString()
            user.adminLoginOtp = adminLoginOtp
            user.adminLoginOtpExpires = new Date(Date.now() + 10 * 60 * 1000)
            await user.save()

            const emailResult = await sendVerification(user.email, adminLoginOtp)
            if (!emailResult.success) {
                user.adminLoginOtp = null
                user.adminLoginOtpExpires = null
                await user.save()
                return res.status(503).json({ flag: 1, message: "Unable to send the admin verification code. Please try again." })
            }

            return res.json({ flag: 0, needsAdminOtp: true, message: "A verification code was sent to your admin email." })
        }

        return res.json({
            flag: 0,
            message: "User login successfully",
            sessionToken: createUserSessionToken(user.email),
            user: {
                _id: user._id,
                name: user.name,
                type: user.type,
                email: user.email
            }
        })

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const verifyAdminLogin = async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase()
        const verifyCode = String(req.body.verifyCode || "")
        if (!email || !/^\d{6}$/.test(verifyCode)) {
            return res.status(400).json({ flag: 1, message: "Enter your email and the 6-digit code." })
        }

        const user = await Usermodel.findOne({ email, type: "Admin", status: true })
        if (!user || !user.verify || user.adminLoginOtp !== verifyCode) {
            return res.status(401).json({ flag: 1, message: "Invalid verification code." })
        }
        if (!user.adminLoginOtpExpires || user.adminLoginOtpExpires.getTime() < Date.now()) {
            user.adminLoginOtp = null
            user.adminLoginOtpExpires = null
            await user.save()
            return res.status(401).json({ flag: 1, message: "This code has expired. Sign in again to get a new code." })
        }

        let sessionToken
        try { sessionToken = createAdminSessionToken(user.email) } catch (error) {
            return res.status(503).json({ flag: 1, message: "Admin support session is not configured." })
        }
        user.adminLoginOtp = null
        user.adminLoginOtpExpires = null
        await user.save()

        return res.json({ flag: 0, message: "Admin email verified.", sessionToken, user: { _id: user._id, name: user.name, type: user.type, email: user.email } })
    } catch (error) {
        console.error("Admin login verification failed:", error.message)
        return res.status(500).json({ flag: 1, message: "Could not verify the code. Please try again." })
    }
}


const register = async (req, res) => {

    const data = req.body
    const email = data.email?.trim().toLowerCase()

    try {

        if (!data.name?.trim() || !email || !data.password || !data.type) {
            return res.status(400).json({
                flag: 1,
                message: "Name, email, password, and account type are required"
            })
        }

        if (data.password !== data.c_password) {
            return res.status(400).json({
                flag: 1,
                message: "Passwords do not match"
            })
        }

        // EMAIL CHECK
        const emailCheck = await Usermodel.findOne({ email })
        if (emailCheck) {
            return res.status(409).json({
                flag: 1,
                message: "Email already exists"
            })
        }

        // NUMBER CHECK
        if(data.number){
        const numberCheck = await Usermodel.findOne({ number: data.number })
        if (numberCheck) {
            return res.status(409).json({
                flag: 1,
                message: "Number already exists"
            })
        }
    }

        const hashedPassword = await bcryptjs.hash(data.password, 12);

        const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

        function generate10DigitNumber() {
  return Math.floor(1000000000 + Math.random() * 9000000000);
}

const demonumber = generate10DigitNumber();

function generateDemoAadhaar() {
  let aadhaar = "";

  for (let i = 0; i < 12; i++) {
    aadhaar += Math.floor(Math.random() * 10);
  }

  return aadhaar;
}

const demoAadhaar = generateDemoAadhaar();


        // CREATE USER
        const user = new Usermodel({
            name: data.name,
            state: data.state,
            location: data.location,
            id_proofType: data.id_proofType,
            type: data.type,
            email,
            password: hashedPassword,
            gender: data.gender,
            number: data.number || `DEMO-${demonumber}`,
            dob: data.dob,
            address: data.address,
            id_proof: data.id_proof || `Demo-${demoAadhaar}` ,
            image: data.image,
            profession: data.profession,
            exprince: data.experience,
            verifycode:verifyCode
        })

        // SAVE
        await user.save()

        const emailResult = await sendVerification(user.email, verifyCode)
        if (!emailResult.success) {
            await Usermodel.findByIdAndDelete(user._id)
            return res.status(503).json({
                flag: 1,
                message: "Unable to send the verification email. Please try again later."
            })
        }

        return res.status(201).json({
            flag: 0,
            message: "Registration successful. Check your email for the verification code."
        })

    } catch (error) {
        console.log(error.message)
        if (error.code === 11000) {
            return res.status(409).json({
                flag: 1,
                message: "Email, phone number, or ID proof already exists"
            })
        }

        return res.status(500).json({
            flag: 1,
            message: "Unable to register the account. Please try again later."
        })
    }
}


// const registerdemo = async (req, res) => {
//   const data = req.body;

//   try {
//     // PASSWORD MATCH
//     if (data.password !== data.c_password) {
//       return res.status(400).json({
//         flag: 1,
//         message: "Passwords do not match",
//       });
//     }

//     // EMAIL CHECK
//     const emailCheck = await Usermodel.findOne({ email: data.email });
//     if (emailCheck) {
//       return res.status(400).json({
//         flag: 1,
//         message: "Email already exists",
//       });
//     }

//     // NUMBER CHECK
//     if (data.number) {
//       const numberCheck = await Usermodel.findOne({ number: data.number });

//       if (numberCheck) {
//         return res.status(400).json({
//           flag: 1,
//           message: "Number already exists",
//         });
//       }
//     }

//     const encrypted = encryptPassword(data.password);
//     const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

//     const demonumber = Math.floor(1000000000 + Math.random() * 9000000000);
//     const demoAadhaar = Array.from({ length: 12 }, () => Math.floor(Math.random() * 10)).join("");

//     const user = new Usermodel({
//       name: data.name,
//       state: data.state,
//       location: data.location,
//       id_proofType: data.id_proofType,
//       type: data.type,
//       email: data.email,
//       password: encrypted,
//       gender: data.gender,
//       number: data.number || `DEMO-${demonumber}`,
//       dob: data.dob,
//       address: data.address,
//       id_proof: data.id_proof || `Demo-${demoAadhaar}`,
//       image: data.image,
//       profession: data.profession,
//       exprince: data.exprince,
//       verifycode: verifyCode,
//     });

//     await user.save();

//     const emailResult = await sendVerification(user.email, verifyCode);

//     console.log("Email Result:", emailResult);

//     if (!emailResult.success) {
//       await Usermodel.findByIdAndDelete(user._id);

//       return res.status(500).json({
//         flag: 1,
//         message: "Failed to send verification email.",
//         error: emailResult.error,
//       });
//     }

//     return res.status(200).json({
//       flag: 0,
//       message: "Registration successful. Verification email sent.",
//       data: user,
//     });

//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       flag: 1,
//       message: error.message,
//     });
//   }
// };

const verify = async (req, res) => {
  try {
    const { email, verifyCode } = req.body;

    if (!email || !verifyCode) {
      return res.status(400).json({
        flag: 1,
        message: "Email and OTP are required.",
      });
    }

    const user = await Usermodel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({
        flag: 1,
        message: "User not found.",
      });
    }

    if (user.verify) {
      return res.status(400).json({
        flag: 1,
        message: "Account is already verified.",
      });
    }

    if (String(user.verifycode) !== String(verifyCode)) {
      return res.status(400).json({
        flag: 1,
        message: "Invalid OTP.",
      });
    }

    user.verify = true;
    user.verifycode = null;

    await user.save();

    try {
      await sendWelcomeEmail(user.email, user.name);
    } catch (err) {
      console.log("Welcome email failed:", err.message);
    }

    return res.status(200).json({
      flag: 0,
      message: "Email verified successfully.",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      flag: 1,
      message: "Internal Server Error",
    });
  }
};


const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        flag: 1,
        message: "Email is required.",
      });
    }

    const user = await Usermodel.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(404).json({
        flag: 1,
        message: "User not found.",
      });
    }

    if (user.verify) {
      return res.status(400).json({
        flag: 1,
        message: "Account is already verified.",
      });
    }

    // Generate New 6 Digit OTP
    const verifyCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    user.verifycode = verifyCode;

    await user.save();

    // Send Email
    await sendVerification(user.email, verifyCode);

    return res.status(200).json({
      flag: 0,
      message: "New OTP sent successfully.",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      flag: 1,
      message: "Internal Server Error",
    });
  }
};

const requestPasswordReset = async (req, res) => {
    const email = req.body.email?.trim().toLowerCase();
    const genericMessage = "If an account exists for that email, a reset code has been sent.";
    if (!email) return res.status(400).json({ flag: 1, message: "Enter your email address." });
    try {
        const user = await Usermodel.findOne({ email });
        if (!user) return res.json({ flag: 0, message: genericMessage });
        if (user.passwordResetSentAt && Date.now() - user.passwordResetSentAt.getTime() < 60_000) {
            return res.status(429).json({ flag: 1, message: "Please wait a minute before requesting another code." });
        }
        const code = String(crypto.randomInt(100000, 1000000));
        user.passwordResetCode = crypto.createHash("sha256").update(code).digest("hex");
        user.passwordResetExpires = new Date(Date.now() + 10 * 60 * 1000);
        user.passwordResetSentAt = new Date();
        await user.save();
        const sent = await sendPasswordResetEmail(user.email, user.name, code);
        if (!sent?.success) {
            user.passwordResetCode = null;
            user.passwordResetExpires = null;
            await user.save();
            return res.status(503).json({ flag: 1, message: "Could not send the reset email. Please try again." });
        }
        return res.json({ flag: 0, message: genericMessage });
    } catch (error) {
        console.error("Password reset request failed:", error.message);
        return res.status(500).json({ flag: 1, message: "Could not request a password reset." });
    }
};

const resetPassword = async (req, res) => {
    const email = req.body.email?.trim().toLowerCase();
    const code = String(req.body.code || "");
    const password = req.body.password || "";
    if (!email || !/^\d{6}$/.test(code) || password.length < 8 || password !== req.body.confirmPassword) {
        return res.status(400).json({ flag: 1, message: "Enter the 6-digit code and matching passwords (at least 8 characters)." });
    }
    try {
        const user = await Usermodel.findOne({ email });
        const codeHash = crypto.createHash("sha256").update(code).digest("hex");
        if (!user || !user.passwordResetCode || user.passwordResetCode !== codeHash || !user.passwordResetExpires || user.passwordResetExpires.getTime() < Date.now()) {
            return res.status(400).json({ flag: 1, message: "The code is invalid or expired. Request a new code." });
        }
        if (await passwordsMatch(password, user.password)) {
            return res.status(400).json({ flag: 1, message: "Choose a password different from your current one." });
        }
        user.password = await bcryptjs.hash(password, 12);
        user.passwordResetCode = null;
        user.passwordResetExpires = null;
        user.passwordResetSentAt = null;
        await user.save();
        return res.json({ flag: 0, message: "Password reset successfully. Please sign in with your new password." });
    } catch (error) {
        console.error("Password reset failed:", error.message);
        return res.status(500).json({ flag: 1, message: "Could not reset your password." });
    }
};

const changePassword = async (req, res) => {
    const data = req.body
    try {
        const user = await Usermodel.findOne({ email: data.email })
        if (!user) {
            return res.send(message.user)
        }

        const currentMatches = await passwordsMatch(data.current_password, user.password)
        if (!currentMatches) {
            return res.send(message.current_password)
        }

        if (data.new_password !== data.c_password) {
            return res.send(message.password)
        }

        const sameAsOld = await passwordsMatch(data.new_password, user.password)
        if (sameAsOld) {
            return res.send(message.newPassword)
        }

        user.password = await bcryptjs.hash(data.new_password, 12)
        await user.save()
        res.send(message.changePassword)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const userdelete = async (req, res) => {
    try {
        const id = req.params._id
        const user = await Usermodel.findByIdAndDelete(id)

        if (!user) {
            return res.send(message.user)
        }

        res.send(message.delete)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const addAddress = async (req, res) => {
    const id = req.params._id
    try {
        const user = await Usermodel.findById(id)
        if (!user) {
            return res.send(message.user)
        }

        const currentAddress = user.address || []
        const newAddress = req.body.new_address
        currentAddress.push(newAddress)
        user.address = currentAddress
        await user.save()
        res.send(message.add_address)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const updateAddress = async (req, res) => {
    const id = req.params._id
    const index = req.body.index

    try {
        const user = await Usermodel.findById(id)
        if (!user) {
            return res.send(message.user)
        }

        const newAddress = req.body.new_address
        user.address[index] = newAddress
        await user.save()
        res.send(message.updateAddress)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const deleteAddress = async (req, res) => {
    const id = req.params._id
    const index = req.body.index
    try {
        const user = await Usermodel.findById(id)
        if (!user) {
            return res.send(message.user)
        }

        user.address.splice(index, 1)
        await user.save()
        res.send(message.Data_delete)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const status = async (req, res) => {
    const id = req.params.id
    const flag = req.body.flag
    const objKey = {}
    try {
        const user = await Usermodel.findById(id)
        if (!user) {
            return res.send(message.user)
        }

        if (flag == 1) {
            objKey.is_top = !user.is_top
        } else {
            objKey.status = !user.status
        }

        await Usermodel.findByIdAndUpdate(id, objKey)
        if (Object.hasOwn(objKey, "status")) {
            const nextStatus = objKey.status;
            sendAccountStatusEmail(user.email, user.name, nextStatus).catch((emailError) => {
                console.error("Account status email error:", emailError.message)
            })
        }
        res.send(message.status_update)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const edituser = async (req, res) => {
    try {
        const id = req.params.id

        const existingUser = await Usermodel.findById(id)
        if (!existingUser) {
            return res.send(message.user)
        }

        const data = {
            name: req.body.name,
            email: req.body.email,
            number: req.body.number,
            gender: req.body.gender,
            dob: req.body.dob,
            state: req.body.state,
            location: req.body.location,
            address: req.body.address,
            profession: req.body.profession,
            exprince: req.body.exprince ?? req.body.experience,
            id_proof: req.body.id_proof,
            id_proofType: req.body.id_proofType,
            image: req.body.image,
        }

        // Role, Active/Inactive and featured flags are admin-only controls.
        // Public profile edits (owner/agent self-service) cannot change them.
        if (req.isAdmin) {
            data.type = req.body.type
            data.status = req.body.status === true || req.body.status === "true"
            data.is_top = req.body.is_top === true || req.body.is_top === "true"
        }

        await Usermodel.findByIdAndUpdate(id, data)
        res.send(message.Data_update)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const visit_user = async (req, res) => {
  try {
    const data = req.body;
    const client = req.authenticatedClient || {
      name: String(data.name || "").trim(),
      email: String(data.email || "").trim().toLowerCase(),
    };
    if (!client.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(client.email || "")) {
      return res.status(400).json({ msg: "Enter your name and a valid email address to book a visit.", flag: 1 });
    }
    const property = await Propertymodel.findOne({ _id: data.propertyId, status: true });
    if (!property) return res.status(404).json({ msg: "Property is not available for booking.", flag: 1 });
    const visitDate = new Date(data.visitDate);
    const latestVisitDate = new Date();
    latestVisitDate.setDate(latestVisitDate.getDate() + 15);
    latestVisitDate.setHours(23, 59, 59, 999);
    if (!Number.isFinite(visitDate.getTime()) || visitDate <= new Date() || visitDate > latestVisitDate) {
      return res.status(400).json({ msg: "Choose a future visit date within the next 15 days.", flag: 1 });
    }
    const indiaTime = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(visitDate).filter((part) => part.type === "hour" || part.type === "minute").map(({ type, value }) => [type, Number(value)]));
    if (indiaTime.hour < 9 || indiaTime.hour > 20 || (indiaTime.hour === 20 && indiaTime.minute > 0)) {
      return res.status(400).json({ msg: "Booking time is only between 9:00 AM and 8:00 PM.", flag: 1 });
    }
    if (!/^[6-9]\d{9}$/.test(String(data.contact || "").trim())) {
      return res.status(400).json({ msg: "Please enter a valid 10-digit contact number.", flag: 1 });
    }

    const normalizeName = (value) => String(value || "").trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const ownerValue = String(property.owner || "").trim();
    const [owner, assignedAgent] = await Promise.all([
      ownerValue ? Usermodel.findOne({
        type: "Property Owner",
        $or: [
          { name: new RegExp(`^${normalizeName(ownerValue)}$`, "i") },
          { email: ownerValue.toLowerCase() },
        ],
      }).select("name email") : null,
      property.agent ? Usermodel.findOne({
        type: "Agent",
        name: new RegExp(`^${normalizeName(property.agent)}$`, "i"),
      }).select("name email") : null,
    ]);
    const ownerEmail = property.owner_email?.toLowerCase() || owner?.email?.toLowerCase() || (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerValue) ? ownerValue.toLowerCase() : "");

    const bookVisit = new VistModel({
      name: client.name,
      email: client.email,
      contact: String(data.contact || "").trim(),
      owner_email: ownerEmail,
      agent_email: assignedAgent?.email.toLowerCase() || "",
      visitDate,
      agentName: assignedAgent?.name || "",
      propertyName: property.name || "",
      propertyType: property.propertyType || property.type || "",
      state: property.state || "",
      city: property.city || "",
      location: property.location || "",
    });

    const savedVisit = await bookVisit.save();


    await sendVisitBookedEmail(
      client.email,
      client.name,
      property.name || "",
      savedVisit.visitDate,
      assignedAgent?.name || "",
      savedVisit._id,
      assignedAgent?.email,
      ownerEmail
    );


    res.status(201).json({
      msg: "Visit booked successfully",
      flag: 0,
      ownerNotified: Boolean(ownerEmail),
      visit: savedVisit,
    });


  } catch (error) {

    console.log(error);

    if (error?.code === 11000 && error?.keyPattern?.email) {
      return res.status(409).json({
        msg: "A visit request with this email is already on file. Please contact our team if you need to arrange another visit.",
        flag: 1,
      });
    }

    res.status(500).json({
      msg: "We couldn’t complete your visit booking right now. Please try again in a moment.",
      flag: 1,
    });

  }
};

const getAgentVisits = async (req, res) => {
  try {
    const email = req.params.email?.trim().toLowerCase();
    if (req.authenticatedUser.type !== "Admin" && (req.authenticatedUser.type !== "Agent" || req.authenticatedUser.email.toLowerCase() !== email)) {
      return res.status(403).json({ flag: 1, message: "You can only view visits assigned to your account." });
    }
    const visits = await VistModel.find({ agent_email: email }).sort({ visitDate: 1 });
    return res.json({ flag: 0, visits });
  } catch (error) {
    console.error("Could not load agent visits:", error.message);
    return res.status(500).json({ flag: 1, message: "Could not load client visits" });
  }
};

const getOwnerVisits = async (req, res) => {
  try {
    const email = req.params.email?.trim().toLowerCase();
    if (req.authenticatedUser.type !== "Admin" && (req.authenticatedUser.type !== "Property Owner" || req.authenticatedUser.email.toLowerCase() !== email)) {
      return res.status(403).json({ flag: 1, message: "You can only view visits for your properties." });
    }
    const visits = await VistModel.find({ owner_email: email }).sort({ visitDate: 1 });
    return res.json({ flag: 0, visits });
  } catch (error) {
    console.error("Could not load owner visits:", error.message);
    return res.status(500).json({ flag: 1, message: "Could not load property visits." });
  }
};



const send_contact_email = async (req, res) => {
  try {
    const client = req.authenticatedClient;
    const body = req.body || {};
    const name = String(body.name || client?.name || "").trim();
    const email = String(body.email || client?.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const property = String(body.property || "").trim();
    const message = String(body.message || "").trim();
    const submissionId = String(body.submissionId || "").trim();
    if (!name || name.length > 120) return res.status(400).json({ message: "Enter a name (up to 120 characters)." });
    if (!emailPattern.test(email) || email.length > 254) return res.status(400).json({ message: "Enter a valid email address." });
    if (phone.length > 40 || !/^[+()\d.\-\s]*$/.test(phone)) return res.status(400).json({ message: "Enter a valid phone number." });
    if (property.length > 200) return res.status(400).json({ message: "Property details are too long." });
    if (!message || message.length > 5000) return res.status(400).json({ message: "Enter an enquiry message (up to 5000 characters)." });
    if (!/^[a-zA-Z0-9_-]{16,100}$/.test(submissionId)) return res.status(400).json({ message: "Please refresh the page and submit your enquiry again." });

    const result = await EnquiryModel.findOneAndUpdate(
      { submissionId },
      { $setOnInsert: { submissionId, name, email, phone, property, message } },
      { upsert: true, new: true, setDefaultsOnInsert: true, includeResultMetadata: true },
    );
    const created = !result.lastErrorObject?.updatedExisting;
    if (!created) return res.status(200).json({ message: "Your enquiry has already been received. Email requests were not repeated." });

    let emailStatus;
    try {
      emailStatus = await sendEnquiryEmails({ name, email, phone, property, message });
    } catch (error) {
      console.error("Enquiry email setup failed:", error.message);
      emailStatus = { admin: { status: "failed" }, customer: { status: "failed" } };
    }
    return res.status(201).json({
      message: "Your enquiry has been received.",
      emailStatus,
      notificationMessage: emailStatus.admin.status === "failed"
        ? "Your enquiry was saved, but we could not submit the admin notification email."
        : emailStatus.customer.status === "not_sent"
          ? "Your enquiry was saved. Customer confirmation email requires a verified sender domain."
          : "Your enquiry was saved. Email requests may be accepted by the provider, but delivery is not confirmed.",
    });
  } catch (error) {
    console.error("Enquiry submission failed:", error?.code || error?.name || "database_error");
    if (error?.code === 11000) return res.status(200).json({ message: "Your enquiry has already been received." });
    return res.status(500).json({ message: "We could not save your enquiry. Please try again." });
  }
};
module.exports = {visit_user, getAgentVisits, getOwnerVisits, send_contact_email, login, verifyAdminLogin, requestPasswordReset, resetPassword, verify, resendOtp, edituser, register, getUser, getUserAll, getAuthenticatedProfile, changePassword, userdelete, addAddress, updateAddress, deleteAddress, status }
