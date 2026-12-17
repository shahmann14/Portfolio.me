
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoutes");
const githubRoutes = require("./routes/githubRoutes");

const app = express();

const allowedOrigins = [
  "https://portfolio-me-azure-xi.vercel.app",
  "https://portfolio-9zqp071d1-manns-projects-258a174c.vercel.app",
];

app.use(cors({
  origin: allowedOrigins,
}));

app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.send("Portfolio Backend API is running!");
});

app.use("/api/contact", contactRoutes);
app.use("/api/github", githubRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();