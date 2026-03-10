require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const { body, validationResult } = require("express-validator");
const nodemailer = require("nodemailer");
const winston = require("winston");
const morgan = require("morgan");
const path = require("path");
const fs = require("fs");

// ─── Logger ───────────────────────────────────────────────────────────────────
const logsDir = path.join(__dirname, "logs");
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir);

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) =>
      `[${timestamp}] ${level.toUpperCase()}: ${message}`
    )
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: path.join(logsDir, "error.log"), level: "error" }),
    new winston.transports.File({ filename: path.join(logsDir, "combined.log") }),
  ],
});

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(express.json());
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(morgan("combined", {
  stream: { write: (msg) => logger.info(msg.trim()) },
}));

// ─── Rate Limiting ────────────────────────────────────────────────────────────
const contactLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX) || 5,
  message: { error: "Too many requests. Please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});

// ─── Nodemailer Transport ─────────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

// ─── Validation Rules ─────────────────────────────────────────────────────────
const contactValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ max: 100 }),
  body("email")
    .trim()
    .isEmail()
    .withMessage("Valid email is required")
    .normalizeEmail(),
  body("phone").optional({ checkFalsy: true }).trim().isLength({ max: 30 }),
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required")
    .isLength({ max: 2000 }),
];

// ─── Email HTML builder ───────────────────────────────────────────────────────
function buildEmailHtml({ name, email, phone, message }) {
  const now = new Date().toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Yerevan",
  });

  // Solid colors only — no gradients/rgba (breaks in Outlook)
  const HEADER_BG   = "#1e3a5f";   // dark navy  → white text ✓
  const HEADER_SUB  = "#a8c4e0";   // light blue → visible on navy ✓
  const BADGE_BG    = "#2d5a8e";   // mid navy   → white text ✓
  const ACCENT      = "#1d6fd6";   // bright blue → white text ✓
  const LABEL_COLOR = "#555555";   // medium gray → visible on white ✓
  const VALUE_COLOR = "#111111";   // near-black  → on white ✓
  const DIVIDER     = "#e8e8e8";
  const MSG_BG      = "#f4f8ff";   // very light blue tint → dark text ✓
  const FOOTER_BG   = "#f0f4f8";
  const FOOTER_TEXT = "#666666";

  const row = (label, value, href = null) => `
    <tr>
      <td width="120" valign="top" style="padding:12px 16px;color:${LABEL_COLOR};font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:0.5px;white-space:nowrap;border-bottom:1px solid ${DIVIDER}">${label}</td>
      <td valign="top" style="padding:12px 16px;color:${VALUE_COLOR};font-size:15px;border-bottom:1px solid ${DIVIDER}">
        ${href ? `<a href="${href}" style="color:${ACCENT};text-decoration:none">${value}</a>` : value}
      </td>
    </tr>`;

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#e9eef4;font-family:Arial,Helvetica,sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" bgcolor="#e9eef4" style="padding:32px 16px">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:600px;width:100%;border:1px solid #d0d9e4">

      <!-- Header -->
      <tr>
        <td bgcolor="${HEADER_BG}" style="padding:28px 32px">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td>
                <p style="margin:0 0 6px 0;font-size:11px;color:${HEADER_SUB};text-transform:uppercase;letter-spacing:1px">Business Consult CJSC</p>
                <h1 style="margin:0;font-size:20px;color:#ffffff;font-weight:bold">New Contact Form Message</h1>
              </td>
              <td align="right" valign="top">
                <table cellpadding="0" cellspacing="0"><tr>
                  <td bgcolor="${BADGE_BG}" style="padding:5px 12px;font-size:12px;color:#ffffff;white-space:nowrap">${now} (AM)</td>
                </tr></table>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Sender details -->
      <tr>
        <td style="padding:0">
          <table width="100%" cellpadding="0" cellspacing="0">
            ${row("Name",  name)}
            ${row("Email", email, `mailto:${email}`)}
            ${row("Phone", phone || "—", phone ? `tel:${phone}` : null)}
          </table>
        </td>
      </tr>

      <!-- Message -->
      <tr>
        <td style="padding:24px 32px 8px">
          <p style="margin:0 0 10px 0;font-size:12px;color:${LABEL_COLOR};font-weight:bold;text-transform:uppercase;letter-spacing:0.5px">Message</p>
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td bgcolor="${MSG_BG}" style="padding:16px 20px;font-size:15px;color:${VALUE_COLOR};line-height:1.7;border-left:4px solid ${ACCENT}">
                <pre style="margin:0;font-family:Arial,Helvetica,sans-serif;white-space:pre-wrap;word-wrap:break-word">${message}</pre>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Reply button -->
      <tr>
        <td style="padding:20px 32px 28px">
          <table cellpadding="0" cellspacing="0"><tr>
            <td bgcolor="${ACCENT}" style="padding:0">
              <a href="mailto:${email}" style="display:inline-block;padding:11px 26px;font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none">Reply to ${name}</a>
            </td>
          </tr></table>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td bgcolor="${FOOTER_BG}" style="padding:14px 32px;border-top:1px solid ${DIVIDER};text-align:center">
          <p style="margin:0;font-size:12px;color:${FOOTER_TEXT}">
            Sent via contact form on <a href="https://bc.am" style="color:${ACCENT};text-decoration:none">bc.am</a>
          </p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body>
</html>`;
}

// ─── POST /api/contact ────────────────────────────────────────────────────────
app.post(
  "/api/contact",
  contactLimiter,
  contactValidation,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    const { name, email, phone, message } = req.body;

    const mailOptions = {
      from: `"Business Consult Website" <${process.env.GMAIL_USER}>`,
      to: process.env.RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New message from ${name} — bc.am`,
      text: [
        `Name:    ${name}`,
        `Email:   ${email}`,
        `Phone:   ${phone || "—"}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: buildEmailHtml({ name, email, phone, message }),
    };

    try {
      await transporter.sendMail(mailOptions);
      logger.info(`Contact email sent — from: ${email}, name: ${name}`);
      res.json({ success: true });
    } catch (err) {
      logger.error(`Mail error — from: ${email}: ${err.message}`);
      res.status(500).json({ error: "Failed to send message. Please try again." });
    }
  },
);

// ─── Health check ─────────────────────────────────────────────────────────────
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
