const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    // Ensure visit expiry is active even when production disables Mongoose autoIndex.
    const visitsCollection = mongoose.connection.collection("visits");
    await visitsCollection.createIndex(
      { visitDate: 1 },
      { expireAfterSeconds: 86400 }
    );
    // A client may book multiple visits using the same phone number.
    const visitIndexes = await visitsCollection.indexes();
    const uniqueContactIndex = visitIndexes.find((index) => index.key?.contact === 1 && index.unique);
    if (uniqueContactIndex) await visitsCollection.dropIndex(uniqueContactIndex.name);

    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB Connection Error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
