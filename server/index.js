const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const userRouter = require("./router/userroute");

dotenv.config();

const { PORT = 9000, MONGO_URI } = process.env;

if (!MONGO_URI) {
  console.error(
    "MongoDB connection string is missing. Set MONGO_URI in your environment."
  );
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", userRouter);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
