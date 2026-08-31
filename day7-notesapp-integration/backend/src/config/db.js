const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.mongo_uri);
    console.log("mongodb connected");
  } catch (error) {
    console.log("error while connecting DB", error);
  }
};

module.exports = connectDB;
