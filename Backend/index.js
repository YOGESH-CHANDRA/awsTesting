import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { CronJob } from "cron";
import connectDatabase from "./utils/db.js";

dotenv.config();

const port = process.env.PORT || 3000;

const app = express();
app.use(morgan("dev"));

app.use(express.json());
app.use(helmet());
app.use(cors());

app.get("/", (req, res) => {
  try {
    res.status(200).send({ message: "Server is running perfect" });
  } catch (error) {
    console.log("Error :", error.message);
    res.status(500).send({ message: error.message });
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

connectDatabase().then(() =>
  app.listen(port, () => {
    console.log(`Server is running on port No: ${port}`);
  })
);
