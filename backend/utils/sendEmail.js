import nodemailer from "nodemailer";

const sendEmail = async (options) => {
  // Create a transporter for sending email
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    service: process.env.SMTP_SERVICE, // optional but good to include
    auth: {
      user: process.env.SMTP_MAIL, // 👈 match this with your .env
      pass: process.env.SMTP_PASSWORD,
    },
  });

  // Prepare email message
  const message = {
    from: `${process.env.SMTP_FROM_NAME || "Rizwan Support"} <${process.env.SMTP_MAIL}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
  };

  // Send the email
  await transporter.sendMail(message);
  console.log("✅ Email sent to:", options.email);
};

export default sendEmail;
