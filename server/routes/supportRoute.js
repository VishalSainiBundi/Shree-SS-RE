const crypto = require("crypto");
const express = require("express");
const axios = require("axios");
const SupportTicket = require("../models/supportTicketModel");
const User = require("../models/userModel");
const { sendEmail } = require("../middelwear/Email");
const { requireAdmin } = require("../helper/adminSession");

const supportRoute = express.Router();
const languageNames = { en: "English", hi: "Hindi", hinglish: "Hinglish (Hindi written in Latin letters, with natural English where useful)" };
const isDisabledAccountQuestion = (text) => /account.{0,20}(?:disable|deactivat|suspend|block)|(?:disable|deactivat|suspend|block).{0,20}account|\u0905\u0915\u093e\u0909\u0902\u091f.{0,20}(?:\u092c\u0902\u0926|\u0921\u093f\u0938\u0947\u092c\u0932)|(?:\u092c\u0902\u0926|\u0921\u093f\u0938\u0947\u092c\u0932).{0,20}\u0905\u0915\u093e\u0909\u0902\u091f/i.test(text);

function getBasicSupportReply(message, language) {
  const text = message.toLowerCase();
  if (/admin|human|real person|support team|staff|agent se baat|admin se baat|\u0915\u0938\u094D\u091F\u092E\u0930 \u0938\u092A\u094B\u0930\u094D\u091F|\u090F\u0921\u092E\u093F\u0928/.test(text)) {
    if (language === "en") return "I can connect you with our admin team. Choose 'Not solved' below, then enter your name, email, and issue to send it. They'll reply in this chat within 24 hours.";
    if (language === "hi") return "Main aapka issue admin team ko bhej sakta hoon. Neeche 'Nahi, solve nahi hua' chunein, phir apna naam, email aur issue bhejein. Admin 24 ghante ke andar isi chat mein jawab denge.";
    return "Main aapka issue admin team ko bhej sakta hoon. Neeche **Nahi, solve nahi hua** chunein, phir apna naam, email aur issue bhejein. Admin 24 ghante ke andar isi chat mein jawab denge.";
  }
  const registration = /registr|sign.?up|account ban|account create|register|\u0930\u091c\u093F\u0938\u094D\u091F\u0930|\u092A\u0902\u091C\u0940\u0915\u0930\u0923|\u0916\u093E\u0924\u093E \u092C\u0928/.test(text);
  if (registration) {
    if (language === "en") return "To register, open the home page and select Register. Choose Client, Agent, or Property Owner, then press Continue. Fill in the required details and submit the form. We'll send a verification code to your email; enter it on the verification screen to finish creating your account. Agents and Property Owners also need to provide the requested identity and profile details. Which account type are you registering for?";
    if (language === "hi") return "रजिस्टर करने के लिए होम पेज खोलें और Register चुनें। Client, Agent या Property Owner चुनकर Continue दबाएँ। फॉर्म में माँगी गई जानकारी भरकर सबमिट करें। आपके ईमेल पर verification code आएगा; registration पूरा करने के लिए उसे verification screen पर दर्ज करें। Agent और Property Owner से अतिरिक्त पहचान और प्रोफ़ाइल जानकारी भी माँगी जाती है। आप कौन-सा account बना रहे हैं?";
    return "Registration ke liye home page par **Register** dabayein. Apna role **Client**, **Agent** ya **Property Owner** select karke **Continue** karein. Form mein maangi gayi details bharke submit karein. Aapke email par verification code aayega; registration complete karne ke liye code verification screen par enter karein. Agent aur Property Owner se extra identity/profile details bhi maangi jaati hain. Aap kaunsa account bana rahe hain?";
  }
  if (/login|sign.?in|\u0932\u0949\u0917.?\u0907\u0928|\u0932\u0949\u0917\u093F\u0928/.test(text)) {
    if (language === "en") return "To log in, choose Login, enter your registered email and password, then submit. If you just registered, verify the code sent to your email first. If the password is not accepted, check that you are using the correct account email.";
    if (language === "hi") return "लॉग इन करने के लिए Login चुनें, अपना registered email और password भरें, फिर submit करें। अभी registration किया है तो पहले ईमेल पर आया verification code दर्ज करें। Password स्वीकार न हो तो सही account email जाँचें।";
    return "Login ke liye **Login** par jaakar registered email aur password enter karke submit karein. Naya account banaya hai to pehle email par aaya verification code confirm karein. Password accept na ho to account wala sahi email check karein.";
  }
  if (isDisabledAccountQuestion(text)) {
    if (language === "en") return "Sorry your account is disabled. Please contact our admin team to check the account status. I can’t reactivate an account from this chat. Choose ‘Contact admin’ below and send the email linked to your account; never share your password or OTP.";
    if (language === "hi") return "माफ़ कीजिए, आपका account disabled है। Account status जाँचने के लिए admin team से संपर्क करें। मैं इस chat से account चालू नहीं कर सकता। नीचे ‘Contact admin’ चुनें और account वाला email दें; password या OTP साझा न करें।";
    return "Sorry, aapka account disabled hai. Status check karne ke liye admin team se contact karein. Main chat se account reactivate nahi kar sakta. Neeche ‘Contact admin’ choose karke account wala email bhejein; password ya OTP share na karein.";
  }
  if (/property|ghar|\u092e\u0915\u093E\u0928|\u092A\u094D\u0930\u0949\u092A\u0930\u094D\u091F\u0940|\u0938\u0902\u092A\u0924\u094D\u0924\u093F/.test(text)) {
    if (language === "en") return "Open Buy or the property listings to browse available homes. Use the listing details to review location, price, and features. Tell me your preferred city, budget, and property type and I can guide you to the right filters.";
    if (language === "hi") return "उपलब्ध घर देखने के लिए Buy या property listings खोलें। Listing में location, price और सुविधाएँ देखें। अपना शहर, बजट और property type बताएँ, मैं सही filters चुनने में मदद करूँगा।";
    return "Available properties dekhne ke liye **Buy** ya property listings kholein. Listing mein location, price aur features check karein. Aap city, budget aur property type bata dein, main sahi filters batata hoon.";
  }
  return null;
}

function wantsAdmin(message) {
  return /admin|human|real person|support team|staff|agent se baat|admin se baat|baat kar(?:na|ni)|\u0915\u0938\u094D\u091F\u092E\u0930 \u0938\u092A\u094B\u0930\u094D\u091F|\u090F\u0921\u092E\u093F\u0928|\u0907\u0902\u0938\u093E\u0928 \u0938\u0947 \u092C\u093E\u0924/.test(message.toLowerCase());
}

function fallbackReply(message, history, language) {
  return getBasicSupportReply(message, language) || (language === "en"
    ? "Sorry, I don’t have a reliable answer for that yet. Choose one of the questions below, or ask me to contact admin."
    : language === "hi"
      ? "माफ़ कीजिए, इसका भरोसेमंद जवाब अभी मेरे पास नहीं है। नीचे दिए सवालों में से चुनें या admin से बात करने को कहें।"
      : "Sorry, iska pakka jawab abhi mere paas nahi hai. Neeche diye sawalon mein se chun kar poochhein, ya admin se baat karne ko kahein.");
}

function fallbackSuggestions(language) {
  if (language === "en") return ["How do I reset my password?", "How do I find properties in my budget?", "How do I contact an agent?", "I need to contact admin"];
  if (language === "hi") return ["मैं password reset कैसे करूँ?", "अपने budget में property कैसे खोजूँ?", "मैं agent से कैसे संपर्क करूँ?", "मुझे admin से बात करनी है"];
  return ["Password reset kaise karun?", "Apne budget mein property kaise dhoondhun?", "Agent se contact kaise karun?", "Mujhe admin se baat karni hai"];
}

supportRoute.post("/chat", async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const language = req.body?.language;
  const adminMode = req.body?.adminMode === true;
  if (!message || message.length > 2000) return res.status(400).json({ message: "Please enter a message under 2000 characters." });
  if (!languageNames[language]) return res.status(400).json({ message: "Please select a supported chat language." });
  const history = Array.isArray(req.body?.history)
    ? req.body.history.filter((item) => (item?.role === "user" || item?.role === "assistant") && typeof item?.text === "string").slice(-10).map((item) => ({ role: item.role, text: item.text.slice(0, 2000) }))
    : [];
  if (!adminMode && wantsAdmin(message)) return res.json({ action: "contact_admin", reply: language === "en" ? "Sure. Enter your name, email, and a short description below to send this conversation to our admin team." : language === "hi" ? "Theek hai. Neeche apna naam, email aur issue likhkar bhejein; main yeh conversation admin team ko bhej dunga." : "Theek hai. Neeche apna naam, email aur issue likhkar Send dabayein; main yeh conversation admin team ko bhej dunga." });
  if (!adminMode && isDisabledAccountQuestion(message)) return res.json({ action: "contact_admin", reply: getBasicSupportReply(message, language) });
  if (!process.env.OPENAI_API_KEY) {
    const knownReply = getBasicSupportReply(message, language);
    const adminReply = language === "en"
      ? "The AI service is not configured yet, so I can’t answer admin questions reliably. I can still open dashboard sections: say ‘open agents’, ‘open properties’, ‘open owners’, ‘open clients’, ‘open payments’, or ‘open support’."
      : language === "hi"
        ? "AI service abhi configure nahi hai, isliye main admin sawalon ka bharosemand jawab nahi de sakta. Main sections khol sakta hoon: ‘open agents’, ‘open properties’, ‘open owners’, ‘open clients’, ‘open payments’ ya ‘open support’ kahein."
        : "AI service abhi configure nahi hai, isliye admin sawalon ka pakka jawab nahi de sakta. Main sections khol sakta hoon: ‘open agents’, ‘open properties’, ‘open owners’, ‘open clients’, ‘open payments’ ya ‘open support’ kahein.";
    return res.json({ reply: adminMode ? adminReply : fallbackReply(message, history, language), suggestions: adminMode ? [] : knownReply ? [] : fallbackSuggestions(language), degraded: true });
  }
  try {
    const aiHistory = history.map((item) => ({ role: item.role, content: item.text }));
    const response = await axios.post(process.env.OPENAI_API_URL || "https://api.openai.com/v1/chat/completions", {
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.4,
      max_tokens: 500,
      messages: [
        { role: "system", content: adminMode
          ? `You are the Shree SS Real Estate admin panel assistant. Help an authenticated administrator understand and navigate the dashboard sections: dashboard, properties, agents, owners, clients, payments, and support. Give short practical steps. You do not have access to live database records and must never claim that you changed or verified anything. Never invent counts, customer details, property details, or payment data. Reply in the selected language: ${languageNames[language]}.`
          : `You are Shree SS Real Estate customer support. Answer the user's current question directly and in its context. Use the full conversation history to understand what the question refers to (including a property, person, account, previous answer, or follow-up); keep names and details tied to the correct subject and do not switch to a generic answer. If the reference is unclear, ask one brief clarifying question. Give a practical solution tailored to the specific flow or issue the user describes, with short steps where useful. Reply in the selected language: ${languageNames[language]}. You can help with general questions too, but be honest about uncertainty. Never invent property listings, prices, policies, contact details, or actions. Never ask for passwords, OTPs, or full card details. If the issue needs staff access or remains unresolved, tell the customer they can mark the answer as not solved to contact admin.` },
        ...aiHistory,
        { role: "user", content: message },
      ],
    }, { timeout: 20000, headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" } });
    const reply = response.data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error("AI provider returned an empty response");
    const uncertain = /\b(?:i (?:do not|don't) know|i cannot answer|i'm not sure|i am not sure|i don't have enough information)\b|मुझे नहीं पता|पक्का जवाब नहीं|जानकारी नहीं है/i.test(reply);
    return res.json({ reply, suggestions: uncertain ? fallbackSuggestions(language) : [] });
  } catch (error) {
    console.error("Support chat provider error:", error.response?.status || error.message);
    const knownReply = getBasicSupportReply(message, language);
    return res.json({ reply: fallbackReply(message, history, language), suggestions: knownReply ? [] : fallbackSuggestions(language), degraded: true });
  }
});

supportRoute.post("/tickets", async (req, res) => {
  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim().toLowerCase();
  const language = req.body?.language;
  const issue = typeof req.body?.issue === "string" ? req.body.issue.trim() : "";
  const satisfaction = req.body?.satisfied;
  const messages = Array.isArray(req.body?.messages) ? req.body.messages.slice(-20) : [];
  if (issue.length < 5 || issue.length > 2000) return res.status(400).json({ message: "Please describe your issue in 5 to 2000 characters." });
  if (satisfaction !== false) return res.status(400).json({ message: "Admin support is available after you mark the AI answer as not solved." });
  if (name.length < 1 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return res.status(400).json({ message: "Please enter your name and a valid email address." });
  if (!languageNames[language] || messages.length === 0 || messages.some((item) => !["user", "assistant"].includes(item?.role) || typeof item?.text !== "string" || item.text.length > 2000)) return res.status(400).json({ message: "The support conversation could not be submitted." });
  try {
    const ticketId = crypto.randomBytes(24).toString("hex");
    const customer = await User.findOne({ email }).select('type').lean();
    const customerType = ['Agent', 'Property Owner', 'Client'].includes(customer?.type) ? customer.type : 'Guest';
    const ticket = await SupportTicket.create({ ticketId, name, email, customerType, issue, language, messages: messages.map((item) => ({ role: item.role, text: item.text })), dueAt: new Date(Date.now() + 24 * 60 * 60 * 1000) });
    try {
      const admins = await User.find({ type: "Admin", status: true, verify: true }).select("email").lean();
      const transcript = messages.map((item) => `${item.role === "user" ? name : "Assistant"}: ${item.text}`).join("\n\n");
      await Promise.allSettled(admins.map((admin) => sendEmail({ to: admin.email, subject: `Customer support issue ${ticket.ticketId}`, text: `A customer support issue needs attention within 24 hours.\n\nCustomer: ${name}\nEmail: ${email}\nTicket: ${ticket.ticketId}\n\nConversation:\n${transcript}\n\nReply to this ticket from the Admin Support inbox.` })));
    } catch (notificationError) { console.error("Support admin notification failed:", notificationError.message); }
    return res.status(201).json({ ticketId: ticket.ticketId, dueAt: ticket.dueAt, message: "Your issue was sent to the admin team. They will reply in this chat within 24 hours." });
  } catch (error) {
    console.error("Support ticket creation failed:", error.message);
    return res.status(500).json({ message: "Could not send the issue to admin. Please try again." });
  }
});

supportRoute.get("/tickets/:ticketId/reply", async (req, res) => {
  const ticket = await SupportTicket.findOne({ ticketId: req.params.ticketId }).select("status adminReply repliedAt");
  if (!ticket) return res.status(404).json({ message: "Support ticket not found." });
  return res.json({ status: ticket.status, reply: ticket.adminReply, repliedAt: ticket.repliedAt });
});

supportRoute.get("/admin/tickets", requireAdmin, async (req, res) => {
  try {
    const tickets = await SupportTicket.find().sort({ status: 1, createdAt: -1 }).limit(200).lean();
    const emails = [...new Set(tickets.map((ticket) => String(ticket.email || "").trim().toLowerCase()).filter(Boolean))];
    const users = emails.length ? await User.find({ email: { $in: emails } }).select("email type").lean() : [];
    const userTypes = new Map(users.map((user) => [String(user.email || "").trim().toLowerCase(), user.type]));
    const ticketsWithUserType = tickets.map((ticket) => ({
      ...ticket,
      customerType: userTypes.get(String(ticket.email || "").trim().toLowerCase()) || ticket.customerType || "Guest",
    }));
    return res.json({ tickets: ticketsWithUserType });
  } catch { return res.status(500).json({ message: "Could not load support issues." }); }
});

supportRoute.post("/admin/tickets/:ticketId/close", requireAdmin, async (req, res) => {
  try {
    const ticket = await SupportTicket.findOne({ ticketId: req.params.ticketId, status: "open" });
    if (!ticket) return res.status(404).json({ message: "Open support issue not found." });
    await sendEmail({
      to: ticket.email,
      subject: `Your Shree SS support issue ${ticket.ticketId} is resolved`,
      text: `Hello ${ticket.name},\n\nOur admin team has marked your support issue as resolved. If you still need help, please submit a new support issue from the chat.\n\nShree SS Real Estate Support`,
      html: `<p>Hello ${String(ticket.name).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])},</p><p>Our admin team has marked your support issue as resolved.</p><p>If you still need help, please submit a new support issue from the chat.</p><p>Shree SS Real Estate Support</p>`,
    });
    ticket.status = "resolved";
    ticket.repliedAt = new Date();
    await ticket.save();
    return res.json({ ticket: { ticketId: ticket.ticketId, status: ticket.status, adminReply: ticket.adminReply, repliedAt: ticket.repliedAt } });
  } catch (error) {
    console.error("Support closure email failed:", error.message);
    return res.status(500).json({ message: "Could not email the customer and close this issue. Check email configuration and try again." });
  }
});

supportRoute.delete("/admin/tickets/:ticketId", requireAdmin, async (req, res) => {
  try {
    const ticket = await SupportTicket.findOneAndDelete({ ticketId: req.params.ticketId });
    if (!ticket) return res.status(404).json({ message: "Support issue not found." });
    return res.json({ message: "Support issue deleted." });
  } catch { return res.status(500).json({ message: "Could not delete the support issue." }); }
});
supportRoute.post("/admin/tickets/:ticketId/reply", requireAdmin, async (req, res) => {
  const reply = typeof req.body?.reply === "string" ? req.body.reply.trim() : "";
  if (!reply || reply.length > 4000) return res.status(400).json({ message: "Enter a reply under 4000 characters." });
  try {
    const ticket = await SupportTicket.findOne({ ticketId: req.params.ticketId });
    if (!ticket) return res.status(404).json({ message: "Support issue not found." });
    const safeReply = reply.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
    await sendEmail({
      to: ticket.email,
      subject: `Reply to your Shree SS support issue ${ticket.ticketId}`,
      text: `Hello ${ticket.name},\n\nOur admin team has replied to your support issue:\n\n${reply}\n\nYou can also view this reply in the support chat.\n\nShree SS Real Estate Support`,
      html: `<p>Hello ${String(ticket.name).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])},</p><p>Our admin team has replied to your support issue:</p><div style="white-space:pre-wrap;padding:16px;background:#f5f5f5;border-radius:8px">${safeReply}</div><p>You can also view this reply in the support chat.</p><p>Shree SS Real Estate Support</p>`,
    });
    ticket.adminReply = reply;
    ticket.status = "resolved";
    ticket.repliedAt = new Date();
    await ticket.save();
    return res.json({ ticket: { ticketId: ticket.ticketId, status: ticket.status, adminReply: ticket.adminReply, repliedAt: ticket.repliedAt } });
  } catch (error) {
    console.error("Support reply email failed:", error.message);
    return res.status(500).json({ message: "Could not email the customer and resolve this issue. Check email configuration and try again." });
  }
});

module.exports = supportRoute;








