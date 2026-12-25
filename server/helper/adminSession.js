const crypto = require("crypto");

const secret = () => process.env.ADMIN_SESSION_SECRET;

const createAdminSessionToken = (email) => {
  if (!secret()) throw new Error("ADMIN_SESSION_SECRET is not configured");
  const payload = Buffer.from(JSON.stringify({ email, expiresAt: Date.now() + 12 * 60 * 60 * 1000 })).toString("base64url");
  const signature = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
};

const verifyAdminSessionToken = (token) => {
  if (!secret() || typeof token !== "string") return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = crypto.createHmac("sha256", secret()).update(payload).digest();
  let received;
  try { received = Buffer.from(signature, "base64url"); } catch { return null; }
  if (received.length !== expected.length || !crypto.timingSafeEqual(received, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data.expiresAt > Date.now() ? data.email : null;
  } catch { return null; }
};

const requireAdmin = async (req, res, next) => {
  const email = verifyAdminSessionToken((req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  if (!email) return res.status(secret() ? 401 : 503).json({ message: "Admin session is missing or expired." });
  try {
    const User = require("../models/userModel");
    const admin = await User.findOne({ email, type: "Admin", status: true }).select("_id");
    if (!admin) return res.status(403).json({ message: "Admin access is required." });
    next();
  } catch {
    res.status(500).json({ message: "Could not verify admin access." });
  }
};


const createUserSessionToken = (email) => createAdminSessionToken(email);

const requireClientSession = async (req, res, next) => {
  const email = verifyAdminSessionToken((req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  if (!email) return res.status(secret() ? 401 : 503).json({ message: "Please log in to send a message." });

  try {
    const User = require("../models/userModel");
    const client = await User.findOne({ email, type: "Client", status: true, verify: true }).select("name email");
    if (!client) return res.status(403).json({ message: "A verified client account is required to send a message." });
    req.authenticatedClient = client;
    next();
  } catch {
    res.status(500).json({ message: "Could not verify your login session." });
  }
};
const requireAuthenticatedUser = async (req, res, next) => {
  const email = verifyAdminSessionToken((req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  if (!email) return res.status(secret() ? 401 : 503).json({ message: "Please log in to continue." });
  try {
    const User = require("../models/userModel");
    const user = await User.findOne({ email, status: true, verify: true }).select("name");
    if (!user) return res.status(403).json({ message: "An active verified account is required." });
    req.authenticatedUser = user;
    return next();
  } catch { return res.status(500).json({ message: "Could not verify your login session." }); }
};
module.exports = { createAdminSessionToken, createUserSessionToken, requireAdmin, requireClientSession, requireAuthenticatedUser };
