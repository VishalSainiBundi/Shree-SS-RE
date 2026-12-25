const express = require("express");
const { requireAuthenticatedUser } = require("../helper/adminSession");
const { synthesizeGreeting } = require("../services/ttsService");

function createTtsRouter({ authenticate = requireAuthenticatedUser, synthesize = synthesizeGreeting } = {}) {
const router = express.Router();
router.post("/greeting", authenticate, async (req, res) => {
  const language = req.body?.language;
  if (language !== "en" && language !== "hi") return res.status(400).json({ message: "Choose English or Hindi." });
  const voice = language === "hi" ? process.env.GOOGLE_TTS_HI_VOICE || "hi-IN-Wavenet-A" : process.env.GOOGLE_TTS_EN_VOICE || "en-IN-Wavenet-A";
  if (process.env.NODE_ENV !== "production") console.info("[TTS] Request started", { language, voice, projectConfigured: Boolean(process.env.GOOGLE_CLOUD_PROJECT), credentialsMode: process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON ? "json-env" : process.env.GOOGLE_APPLICATION_CREDENTIALS ? "key-file" : "application-default" });
  try {
    const result = await synthesize(req.authenticatedUser.name, language);
    if (!result?.audioContent || result.audioContent.length === 0 || result.contentType !== "audio/mpeg") throw new Error("TTS_EMPTY_AUDIO");
    res.set("Content-Type", "audio/mpeg");
    res.set("Cache-Control", "private, no-store");
    if (process.env.NODE_ENV !== "production") console.info("[TTS] Audio response ready", { contentType: result.contentType, bytes: result.audioContent.length });
    return res.send(result.audioContent);
  } catch (error) {
    if (error.message === "TTS_NOT_CONFIGURED") {
      if (process.env.NODE_ENV !== "production") console.error("[TTS] GOOGLE_CLOUD_PROJECT is missing");
      return res.status(503).json({ message: "Voice greeting is not configured." });
    }
    const diagnosticCode = /^TTS_[A-Z_]+$/.test(error.message || "") ? error.message : error.code || "provider_error";
    console.error("TTS synthesis failed:", diagnosticCode);
    return res.status(502).json({ message: "Voice greeting is temporarily unavailable." });
  }
});
return router;
}
module.exports = createTtsRouter();
module.exports.createTtsRouter = createTtsRouter;
