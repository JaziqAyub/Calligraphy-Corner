/***jaybee***/
const { messageHandler } = require("../utils/messageHandler");
const { sendMail, mailUser } = require("../utils/nodemailer");

// contact us form -> mail to the shop, reply goes straight to the customer
const sendContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return messageHandler(res, 400, "Please fill all the fields");
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return messageHandler(res, 400, "Please enter a valid email");
    }
    if (name.length > 100 || message.length > 2000) {
      return messageHandler(res, 400, "Message is too long");
    }

    await sendMail({
      to: mailUser,
      replyTo: email,
      subject: `Calligraphy Corner - message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return messageHandler(res, 200, "Thanks! We'll get back to you soon.");
  } catch (error) {
    console.log(error);
    return messageHandler(res, 500, "Couldn't send your message, try again later");
  }
};

module.exports = { sendContactMessage };
