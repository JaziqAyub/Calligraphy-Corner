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
// render's free plan blocks smtp ports, so when BREVO_API_KEY is set the mail goes over brevo's api (https)
const sendWithBrevo = async (options) => {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "Calligraphy Corner", email: mailUser },
      to: [{ email: options.to }],
      replyTo: options.replyTo ? { email: options.replyTo } : undefined,
      subject: options.subject,
      textContent: options.text,
    }),
  });
  if (!res.ok) {
    throw new Error(`brevo ${res.status}: ${await res.text()}`);
  }
  return true;
};

/***jaybee***/
// sends the mail, or just prints it in the terminal when MAILER_PASS isnt set (local dev)
const sendMail = async (options) => {
  /***jaybee***/
  if (process.env.BREVO_API_KEY) {
    return sendWithBrevo(options);
  }
  if (!process.env.MAILER_PASS) {
    console.log("---- mail not sent (no MAILER_PASS), printing it here ----");
    console.log(`to: ${options.to}\nsubject: ${options.subject}\n${options.text}`);
    return true;
  }
  return transporter.sendMail({ from: mailUser, ...options });
};

module.exports = {transporter, sendMail, mailUser}
