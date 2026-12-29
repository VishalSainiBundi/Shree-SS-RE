

const express = require("express");
const cors = require("cors");
const { config } = require("dotenv");
const path = require("path");

if (process.env.NODE_ENV !== "test") config({ path: path.join(__dirname, ".env") }); // Load the server environment independent of the launch directory.

const fileUpload = require("express-fileupload");

const connectDB = require("./connectDB");
const UserRouter = require("./routes/userRoute");
const propertyRoute = require("./routes/propertyRoute");
const paymentRoute = require("./routes/paymentRoute");
const supportRoute = require("./routes/supportRoute");
const ttsRoute = require("./routes/ttsRoute");
const PORT = process.env.PORT || 5000;

function createApp() {
const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);

const allowedOrigins = (process.env.CORS_ORIGINS || "")
// console.log(process.env.CORS_ORIGINS,"origin")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    if (allowedOrigins.length === 0 && process.env.NODE_ENV !== "production") return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS"));
  },
}));
app.use(fileUpload({ limits: { fileSize: 100 * 1024 * 1024, files: 8 }, abortOnLimit: true, useTempFiles: true, tempFileDir: "/tmp/" }));
app.use(express.json({ limit: "1mb" }));
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

app.use(express.static(path.join(__dirname, "public")));

app.use("/user", UserRouter);
app.use("/property", propertyRoute);
app.use("/payment", paymentRoute);
app.use("/support", supportRoute);
app.use("/tts", ttsRoute);

app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use((error, _req, res, _next) => {
  if (error?.message === "Origin is not allowed by CORS") return res.status(403).json({ message: "Origin is not allowed." });
  if (error?.type === "entity.parse.failed" || (error instanceof SyntaxError && error?.status === 400)) return res.status(400).json({ message: "The request body is not valid JSON." });
  if (error?.status === 413 || error?.code === "LIMIT_FILE_SIZE") return res.status(413).json({ message: "Upload exceeds the 10 MB file limit." });
  console.error("Unhandled request error:", error?.message || "Unknown error");
  return res.status(500).json({ message: "An unexpected server error occurred." });
});

return app;
}

if (require.main === module) {
  connectDB()
    .then(() => createApp().listen(PORT, () => console.log(`Server running on port ${PORT}`)))
    .catch((err) => { console.error("Database startup failed:", err.message); process.exitCode = 1; });
}

module.exports = { createApp };
