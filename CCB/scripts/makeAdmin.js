/***jaybee***/
// makes an already registered user the admin
// usage: npm run make-admin someone@gmail.com
const mongoose = require("mongoose");
const { User } = require("../models/userModel");
require("dotenv").config();

const email = process.argv[2];

const makeAdmin = async () => {
  if (!email) {
    console.log("Give the email: npm run make-admin someone@gmail.com");
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  const user = await User.findOneAndUpdate({ email }, { role: "admin" }, { new: true });
  if (user) {
    console.log(`${user.username} (${user.email}) is admin now`);
  } else {
    console.log("No user with this email, register first");
  }
  await mongoose.disconnect();
};

makeAdmin().catch((error) => {
  console.log(error);
  process.exit(1);
});
