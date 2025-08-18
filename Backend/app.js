import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import nodemailer from "nodemailer";
import { CronJob } from "cron";
import connectDatabase from "./utils/db.js";

dotenv.config();

const app = express();
app.use(morgan("dev"));

app.use(express.json());
app.use(helmet());
app.use(cors());

app.get("/", (req, res) => {
  try {
    console.log("get request");
    res.status(200).send({ message: "Server is running perfect" });
  } catch (error) {
    console.log("Error :", error.message);
    res.status(500).send({ message: error.message });
  }
});

app.get("/api", (req, res) => {
  try {
    res.status(200).send({ message: "Welcome yogesh chandra APi" });
  } catch (error) {
    console.log("Error :", error.message);
    res.status(500).send({ message: error.message });
  }
});

app.post("/send-email", async (req, res) => {
  const { to, subject, text } = req.body;
  console.log(to, subject, text);

  try {
    // Create transporter
    console.log(process.env.EMAIL_USER, process.env.EMAIL_PASS);
    const transporter = nodemailer.createTransport({
      service: "gmail", // or use host, port, and secure
      auth: {
        user: process.env.EMAIL_USER, // your email
        pass: process.env.EMAIL_PASS, // your email password or app-specific password
      },
    });

    // Send mail
    const info = await transporter.sendMail({
      from: `"My App" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border-radius: 8px; background-color: #f9f9f9; border: 1px solid #ddd;">
      <h2 style="color: #333; text-align: center;">Welcome to My App</h2>
      
      <p style="font-size: 16px; color: #555;">
        Hi there,
      </p>
      <p style="font-size: 16px; color: #555;">
        We’re excited to have you on board! Below are your account details:
      </p>

      <div style="background-color: #fff; padding: 15px; border-radius: 5px; border: 1px solid #ddd; margin: 20px 0;">
        <p style="margin: 0; font-size: 16px; color: #333;">
          <strong>Email:</strong> user@example.com
        </p>
        <p style="margin: 0; font-size: 16px; color: #333;">
          <strong>Password:</strong> <span style="background-color: #ffe5e5; padding: 2px 6px; border-radius: 4px; color: #c00;">1234567</span>
        </p>
      </div>

      <p style="font-size: 14px; color: #777;">
        For security reasons, please change your password after logging in.
      </p>

      <div style="text-align: center; margin-top: 25px;">
        <a href="https://yourapp.com/login" style="background-color: #4CAF50; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-size: 16px;">Login Now</a>
      </div>

      <hr style="margin-top: 30px; border: none; border-top: 1px solid #ddd;">
      <p style="font-size: 12px; color: #999; text-align: center;">
        &copy; 2025 My App. All rights reserved.
      </p>
    </div>
  `,
    });

    console.log("Email sent:", info.messageId);
    res.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Failed to send email" });
  }
});

// const job = new CronJob(
//   "*/10 * * * * *", // cronTime
//   function () {
//     console.log("You will see this message every 10 second");
//   },
//   null, // onComplete
//   true, // start immediately
//   "Asia/Kolkata" // Time zone
// );

export default app;
