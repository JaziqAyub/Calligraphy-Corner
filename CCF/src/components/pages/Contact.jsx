/***jaybee***/
import React, { useContext, useEffect, useState } from "react";
import "./Contact.css";
import { ContextJ } from "../../context/Store";
import insta from "../../assets/Insta.jpeg";

const Contact = () => {
  /***jaybee***/
  const { sendContact, user } = useContext(ContextJ);
  const [form, setForm] = useState({
    name: (user && user.username) || "",
    email: (user && user.email) || "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  // user loads a bit after the page (refresh), fill name/email when it comes
  useEffect(() => {
    if (user && user._id) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.username,
        email: prev.email || user.email,
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const done = await sendContact(form);
    if (done) setForm((prev) => ({ ...prev, message: "" }));
    setSending(false);
  };

  return (
    <div className="contact-container">
      <div className="contact-details">
        <h2>Contact Us</h2>
        <p>
          At <strong>Calligraphy Corner</strong>, we’re always here to assist
          you! Whether you have questions about our custom calligraphy pieces,
          need help placing an order, or just want to learn more about our
          services, we're just a message away.
        </p>

        {/***jaybee***/}
        {/* placeholder phone / email / address removed, form sends a mail to the shop */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-row">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
              maxLength={100}
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <textarea
            name="message"
            placeholder="Your message - questions, custom order ideas, anything"
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
            maxLength={2000}
          />
          <button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>

        {/***jaybee***/}
        <a
          className="contact-insta"
          href="https://www.instagram.com/_calligraphy.corner_"
          target="_blank"
          rel="noreferrer"
        >
          <img src={insta} alt="Instagram" />
          Or DM us on Instagram @_calligraphy.corner_
        </a>

        <p>
          Feel free to reach out to us, and our team will respond promptly.
          We’re excited to help you bring your ideas to life with our beautiful
          handcrafted calligraphy.
        </p>
      </div>
    </div>
  );
};

export default Contact;
