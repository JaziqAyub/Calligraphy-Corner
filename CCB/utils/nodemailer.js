const nodemailer = require("nodemailer");
require("dotenv").config()

/***jaybee***/
const mailUser = process.env.MAILER_USER || "jaziqayub00@gmail.com";

let transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465, //587
  secure: true,

  auth: {
    /***jaybee***/
    user: mailUser,
    pass: process.env.MAILER_PASS
  }
});

/***jaybee***/
// sends the mail, or just prints it in the terminal when MAILER_PASS isnt set (local dev)
const sendMail = async (options) => {
  if (!process.env.MAILER_PASS) {
    console.log("---- mail not sent (no MAILER_PASS), printing it here ----");
    console.log(`to: ${options.to}\nsubject: ${options.subject}\n${options.text}`);
    return true;
  }
  return transporter.sendMail({ from: mailUser, ...options });
};

module.exports = {transporter, sendMail, mailUser}
