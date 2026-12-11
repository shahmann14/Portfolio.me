
const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");
const sendContactNotification = require("../services/emailService");

router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields.",
      });
    }

    // Save contact message
    const newContact = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    // Send email notification
    try {
      await sendContactNotification(newContact);
      console.log("Contact notification email sent!");
    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
    }

    return res.status(201).json({
      success: true,
      message: "Your message has been received successfully!",
    });

  } catch (error) {
    console.error("Contact API error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to submit your message. Please try again.",
    });
  }
});

module.exports = router;