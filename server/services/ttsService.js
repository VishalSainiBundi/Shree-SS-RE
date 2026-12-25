const textToSpeech = require("@google-cloud/text-to-speech");

function createTtsService({ clientFactory, env = process.env } = {}) {
  let client;
  async function synthesizeGreeting(name, language) {
    if (!env.GOOGLE_CLOUD_PROJECT) throw new Error("TTS_NOT_CONFIGURED");
    if (!client) {
      if (clientFactory) client = clientFactory();
      else if (env.GOOGLE_APPLICATION_CREDENTIALS_JSON?.trim()) {
        let credentials;
        try { credentials = JSON.parse(env.GOOGLE_APPLICATION_CREDENTIALS_JSON); }
        catch { throw new Error("TTS_INVALID_CREDENTIALS"); }
        if (!credentials.client_email || !credentials.private_key) throw new Error("TTS_INVALID_CREDENTIALS");
        client = new textToSpeech.TextToSpeechClient({ projectId: env.GOOGLE_CLOUD_PROJECT, credentials });
      } else {
        client = new textToSpeech.TextToSpeechClient({ projectId: env.GOOGLE_CLOUD_PROJECT });
      }
    }
    const lang = language === "hi" ? "hi-IN" : "en-IN";
    const voiceName = language === "hi"
      ? (env.GOOGLE_TTS_HI_VOICE || "hi-IN-Wavenet-A")
      : (env.GOOGLE_TTS_EN_VOICE || "en-IN-Wavenet-A");
    const femaleVoices = language === "hi"
      ? ["hi-IN-Wavenet-A", "hi-IN-Wavenet-D", "hi-IN-Wavenet-E"]
      : ["en-IN-Wavenet-A", "en-IN-Wavenet-D", "en-IN-Wavenet-E"];
    if (!femaleVoices.includes(voiceName)) throw new Error("TTS_INVALID_VOICE_CONFIG");
    const safeName = String(name || "").trim().replace(/[<>\r\n]/g, "").slice(0, 80);
    const text = language === "hi"
      ? (safeName ? `\u0928\u092e\u0938\u094d\u0924\u0947 ${safeName}! \u0906\u092a\u0915\u093e \u092b\u093f\u0930 \u0938\u0947 \u0938\u094d\u0935\u093e\u0917\u0924 \u0939\u0948\u0964 \u0939\u092e\u0947\u0902 \u0916\u0941\u0936\u0940 \u0939\u0948 \u0915\u093f \u0906\u092a \u092f\u0939\u093e\u0901 \u0906\u090f \u0939\u0948\u0902\u0964` : "\u0928\u092e\u0938\u094d\u0924\u0947! \u0906\u092a\u0915\u093e \u092b\u093f\u0930 \u0938\u0947 \u0938\u094d\u0935\u093e\u0917\u0924 \u0939\u0948\u0964")
      : (safeName ? `Hello ${safeName}! Welcome back. We are happy to have you here.` : "Hello! Welcome back.");
    const [response] = await client.synthesizeSpeech({
      input: { text },
      voice: { languageCode: lang, name: voiceName, ssmlGender: "FEMALE" },
      audioConfig: { audioEncoding: "MP3" },
    }, { timeout: 15000 });
    if (!response?.audioContent || response.audioContent.length === 0) throw new Error("TTS_EMPTY_AUDIO");
    return { audioContent: response.audioContent, contentType: "audio/mpeg" };
  }
  return { synthesizeGreeting };
}

const { synthesizeGreeting } = createTtsService();
module.exports = { synthesizeGreeting, createTtsService };
