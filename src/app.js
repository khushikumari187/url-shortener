const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/auth.routes");
const urlRoutes = require("./routes/url.routes");
const analyticsRoutes = require("./routes/analytics.routes");

const {
  errorHandler,
  notFoundHandler
} = require("./middleware/errorHandler");

const app = express();

app.disable("x-powered-by");

app.use(
  helmet({
    crossOriginResourcePolicy: false
  })
);

app.use(
  cors({
    origin: true,
    credentials: true
  })
);

app.use(express.json({ limit: "1mb" }));

app.use(express.urlencoded({ extended: true }));

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "URL Shortener API is healthy",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/v1/auth", authRoutes);

app.use("/api/v1/urls", urlRoutes);

app.use("/api/v1/urls", analyticsRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

module.exports = app;