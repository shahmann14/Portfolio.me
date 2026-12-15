
// const nodemailer = require("nodemailer");

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// const sendContactNotification = async (contact) => {
//   await transporter.sendMail({
//     from: `"Portfolio Website" <${process.env.EMAIL_USER}>`,
//     to: process.env.EMAIL_USER,
//     replyTo: contact.email,
//     subject: `New Portfolio Message: ${contact.subject}`,
//     text: `
// New contact form submission

// Name: ${contact.name}
// Email: ${contact.email}
// Subject: ${contact.subject}

// Message:
// ${contact.message}
//     `,
//   });
// };

// module.exports = sendContactNotification;



const { Resend } = require("resend");

const sendContactNotification = async (contact) => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is missing");
  }

  if (!process.env.EMAIL_USER) {
    throw new Error("EMAIL_USER is missing");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { data, error } = await resend.emails.send({
    from:
      process.env.RESEND_FROM_EMAIL ||
      "Portfolio Website <onboarding@resend.dev>",

    to: [process.env.EMAIL_USER],

    replyTo: contact.email,

    subject: `New Portfolio Message: ${contact.subject}`,

    text: `
New contact form submission

Name: ${contact.name}
Email: ${contact.email}
Subject: ${contact.subject}

Message:
${contact.message}
    `,
  });

  if (error) {
    throw new Error(error.message || "Resend email failed");
  }

  console.log("Contact notification email sent!", data.id);

  return data;
};

module.exports = sendContactNotification;
