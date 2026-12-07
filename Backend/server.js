const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
require("dotenv").config();
const connectDB = require("./config/db");
const bookRouter = require("./routes/bookRoutes");
const path = require("path");
const PORT = process.env.PORT || 5000;

connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api/v1/", bookRouter);
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Book Management API is running successfully"
  });
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
