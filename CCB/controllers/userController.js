const { User } = require("../models/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
/***jaybee***/
const { sendMail } = require("../utils/nodemailer");
const { messageHandler } = require("../utils/messageHandler");
const { uploadToCloud } = require("../utils/cloudinary");
const { Item } = require("../models/itemModel");
/***jaybee***/
const { Cart } = require("../models/cartModel");
const fs = require("fs");
require("dotenv").config();

/***jaybee***/
// frontend url for links in mails (reset password)
const clientUrl = (process.env.CLIENT_URL || "http://localhost:3000").split(",")[0];

// secure only in production (https), in production the frontend calls the api through vercel /api so cookie is same site
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "Lax",
};

const registerHandler = async (req, res) => {
  try {
    // const username = req.body.username
    // const email = req.body.email
    // const password = req.body.password

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All credentials required" });
    }
    /***jaybee***/
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: "Please enter a valid email." });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password should be at least 6 characters." });
    }
    const findUser = await User.findOne({ email });
    if (findUser) {
      return res.json({ message: "User already exists." });
    }

    const hashPass = await bcrypt.hash(password, 10);
    const createUser = await User.create({
      username,
      email,
      password: hashPass,
    });
    if (createUser) {
      return res.json({ message: "User created succesfully!" });
    } else {
      return res.json({ message: "All credentials required." });
    }
  } catch (error) {
    console.error(error);
    /***jaybee***/
    res.status(500).json({ message: "Server Error" });
  }
};

const loginHandler = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All credentials Required!" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User Not Found!" });
    }

    //   if (password === user.password){
    //     return res.status(200).json({ message: "Logged in Succesfully" });

    //   }

    const passverify = await bcrypt.compare(password, user.password);

    if (!passverify) {
      return res.status(400).json({ message: "Password incorrect!" });
    }

    const userId = user._id;
    const secretKey = process.env.SECRET_KEY;
    /***jaybee***/
    const token = jwt.sign({ userId }, secretKey, { expiresIn: "30d" });

    if (token) {
      res.cookie("token", token, {
        //saving token in cookies
        maxAge: 1000 * 60 * 60 * 24 * 30, //1month
        /***jaybee***/
        ...cookieOptions,
      });
    }

    /***jaybee***/
    // never send the password hash to frontend
    const safeUser = user.toObject();
    delete safeUser.password;

    return res.status(200).json({
      message: "Logged in successfully!",
      token: token,
      userId: userId,
      /***jaybee***/
      user: safeUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server Error!" });
  }
};

/***jaybee***/
const logoutHandler = async (req, res) => {
  try {
    res.clearCookie("token", cookieOptions);
    return res.status(200).json({ message: "Logged out successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const forgotPassHandler = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email Required!" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(400)
        .json({ message: "User Not found , Kindly Register." });
    }

    // const passwordResetLink = `http://localhost:4000/user/password/reset/${id}`;
    const id = user._id;

    // const passwordResetLink = `http://localhost:4011/user/password/reset/${id}`; for backend
    /***jaybee***/
    // token is signed with the current password hash, so the link stops working once the password is changed (one time use)
    const resetToken = jwt.sign({ userId: id }, process.env.SECRET_KEY + user.password, {
      expiresIn: "15m",
    });
    const passwordResetLink = `${clientUrl}/user/resetPass/${id}?token=${resetToken}`; // for frontEnd

    // const sendMail = await transporter.sendMail({

    //   from : "services@stylehouse.world",
    //   to : email,
    //   subject : "Password reset Link ",
    //   text : passwordResetLink,

    // })

    // if(sendMail){
    //   return res
    //   .status(200)
    //   .json({
    //     message: "Password Rest link sent to your mail Succesfully",
    //   });
    // }

    /***jaybee***/
    await sendMail({
      to: email,
      subject: "Calligraphy Corner - Reset your password",
      text: `Hi ${user.username},\n\nClick the link below to reset your password. It works for 15 minutes.\n\n${passwordResetLink}\n\nIf you didn't ask for this, just ignore this mail.\n\nCalligraphy Corner`,
    });

    return res.status(200).json({
      message: "Password Rest link sent to your mail Succesfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const resetPassHandler = async (req, res) => {
  try {
    // const {email , newPass , confirmPass} = req.body

    // const user = await User.findOne({email})

    // const userId = user._id

    // if(newPass !== confirmPass) {
    //   return res.status(400).json("Password Doesnot match!")
    // }

    // const hashPass = await bcrypt.hash(newPass , 10)

    // const updatePass = await User.findByIdAndUpdate(userId , {

    //   password : hashPass

    // })

    /***jaybee***/
    const { newPass, confirmPass, token } = req.body;

    const { userId } = req.params;

    if (!newPass || !confirmPass) {
      return res.status(400).json({ message: "All credentials required" });
    }

    if (newPass !== confirmPass) {
      /***jaybee***/
      return res.status(400).json({ message: "Password Does not match!" });
    }

    /***jaybee***/
    if (newPass.length < 6) {
      return res
        .status(400)
        .json({ message: "Password should be at least 6 characters." });
    }

    // check the token from the mail link
    const resetUser = await User.findById(userId);
    if (!resetUser || !token) {
      return res
        .status(400)
        .json({ message: "Reset link is invalid or expired" });
    }
    try {
      jwt.verify(token, process.env.SECRET_KEY + resetUser.password);
    } catch (err) {
      return res
        .status(400)
        .json({ message: "Reset link is invalid or expired" });
    }

    const hashPass = await bcrypt.hash(newPass, 10);

    const updatePass = await User.findByIdAndUpdate(userId, {
      password: hashPass,
    });

    if (updatePass) {
      return res.status(200).json({ message: "Password Changed Succesfully" });
    } else {
      return res
        .status(500)
        .json({ message: "Some error . Kindly try again after sometime" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
};

const deleteUserHandler = async (req, res) => {
  try {
    const userId = req.userId; //from isauthenticated
    const { password } = req.body;
    if (!userId) {
      return res.status(400).json({ message: "no user" });
    }
    if (!password) {
      return res.status(400).json({ message: "no pass" });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const verifyPass = await bcrypt.compare(password, user.password);
    if (!verifyPass) {
      return res.status(404).json({ message: "Password does not match" });
    }
    await User.findByIdAndDelete(userId);
    /***jaybee***/
    await Cart.deleteOne({ user: userId });
    res.clearCookie("token", cookieOptions);
    return res.status(200).json({ message: "User deleted successfuly!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error!" });
  }
};

const getUser = async (req, res) => {
  try {
    const userId = req.userId;
    /***jaybee***/
    const user = await User.findById(userId)
      .select("-password")
      .populate({
        path: "items",
      });

    if (user) {
      res.status(200).json({ message: "User Found", payload: user });
    } else {
      res.status(404).json({ message: "user not Found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json("server Error");
  }
};

const changePasshandler = async (req, res) => {
  try {
    // const { email } = req.body;

    /***jaybee***/
    // logged in user (from isAuthenticated), not the email from body
    const { oldPass, newPass, confirmPass } = req.body;

    if (!oldPass || !newPass || !confirmPass) {
      return res.status(400).json({
        message: "All fields are required.",
      });
    }

    if (newPass !== confirmPass) {
      return res.status(400).json({
        message: "New Password and Confirm Password do not match.",
      });
    }

    /***jaybee***/
    if (newPass.length < 6) {
      return res
        .status(400)
        .json({ message: "Password should be at least 6 characters." });
    }

    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(400).json({ messgae: "User not found!" });
    }

    const verifyPass = await bcrypt.compare(oldPass, user.password);

    if (verifyPass) {
      const hashPass = await bcrypt.hash(newPass, 10);

      /***jaybee***/
      await User.findByIdAndUpdate(user._id, {
        password: hashPass,
      });

      res.status(200).json({ message: "Password changed Succesfully!" });
    } else {
      res.status(400).json({ message: "Old password is incorrect!" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
    console.log(error);
  }
};

//forCloudinary
const uploadItemPic = async (req, res) => {
  try {
    const { itemId } = req.query;
    const item = await Item.findById(itemId);
    const user = await User.findById(req.userId);
    if (!item) {
      return messageHandler(res, 404, "Item not found");
    }
    if (!user) {
      return messageHandler(res, 404, "User not found");
    }

    if (user.role == "admin") {
      /***jaybee***/
      // multer puts the file in req.file (not req.body)
      if (!req.file) {
        return messageHandler(res, 400, "Please choose a picture");
      }
      let picUrl;
      if (process.env.CLOUD_NAME) {
        const upload = await uploadToCloud(req.file.path);
        fs.unlink(req.file.path, () => {}); // temp file not needed after cloudinary
        if (!upload) {
          return messageHandler(res, 500, "Picture upload failed, try again");
        }
        picUrl = upload.secure_url;
      } else {
        // no cloudinary in .env (local dev) - keep file in CCuploads, index.js serves it on /uploads
        picUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
      }

      /***jaybee***/
      item.picUrls = [picUrl];
      await item.save();
      return messageHandler(res, 200, "Uploaded Successfully", item);
    } else {
      return messageHandler(
        res,
        403,
        "Some error, kindly upload after sometime!"
      );
    }
  } catch (error) {
    console.log(error);
    messageHandler(res, 500, "Server error");
  }
};

module.exports = {
  registerHandler,
  loginHandler,
  /***jaybee***/
  logoutHandler,
  forgotPassHandler,
  resetPassHandler,
  deleteUserHandler,
  getUser,
  changePasshandler,
  uploadItemPic,
};
