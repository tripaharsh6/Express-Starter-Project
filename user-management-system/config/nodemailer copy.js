/*
📧 NODEMAILER — COMPLETE GUIDE (Basic → Advanced)
1️⃣ Email actually jaata kaise hai? (VERY IMPORTANT THEORY)

Pehle ye samajh, warna Nodemailer ratta lagega.

Email ka flow:
Your App → SMTP Server → Receiver Mail Server → User Inbox

SMTP kya hota hai?

👉 SMTP (Simple Mail Transfer Protocol)
Ye rule-book hai jo decide karti hai:

kaun email bhej sakta hai

kaise bhejni hai

kahan bhejni hai

Common SMTP servers:

Gmail → smtp.gmail.com

Outlook → smtp.office365.com

Yahoo → smtp.mail.yahoo.com

2️⃣ Nodemailer kya hai?

👉 Nodemailer ek Node.js library hai
Jo hume SMTP server se connect karke email bhejne deta hai.

🧠 Simple line me:

Nodemailer = Node.js ka postman for emails 📮

3️⃣ Nodemailer kyun use karte hain? (Use cases)

Real projects me:

Signup ke baad Welcome Email

OTP / Verification code

Forgot Password

Order / Payment confirmation

Admin notifications

4️⃣ Nodemailer install karna
npm init -y
npm install nodemailer

5️⃣ Nodemailer ka CORE CONCEPT (Exam Gold 🥇)

Nodemailer me 3 sabse important cheezein hoti hain:

(A) Transporter

👉 SMTP server se connection

(B) Mail Options

👉 Email ka content

(C) Send Mail

👉 Actually email bhejna

Diagram:

createTransport() → mailOptions → sendMail()

6️⃣ Transporter ko detail me samjho
Transporter kya hai?

👉 Ye ek connection object hai jo:

SMTP server

Authentication
sab handle karta hai

Example (Gmail):
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your@gmail.com",
    pass: "yourpassword"
  }
});


❌ Galat soch: ye email bhej raha
✅ Sahi soch: ye sirf connection bana raha

7️⃣ Gmail password issue (IMPORTANT)

❌ Normal Gmail password kaam nahi karega
✅ App Password use karo

Steps:

Gmail → Security

2-Step Verification ON

App Password generate karo

Us password ko use karo

8️⃣ Mail Options (Email ka structure)
const mailOptions = {
  from: "sender@gmail.com",
  to: "receiver@gmail.com",
  subject: "Hello",
  text: "Simple text email"
};

Har field ka matlab:
Field	Meaning
from	kaun bhej raha
to	kisko
subject	email title
text	normal text
html	HTML email
9️⃣ Pehla FULL working example (Basic)
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your@gmail.com",
    pass: "APP_PASSWORD"
  }
});

const mailOptions = {
  from: "your@gmail.com",
  to: "friend@gmail.com",
  subject: "Test Email",
  text: "Bhai nodemailer working hai 😎"
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Email sent:", info.response);
  }
});

🔟 text vs html (Exam + Project)
text: "Hello"

html: "<h1>Hello</h1><p>This is HTML email</p>"


👉 HTML zyada professional hota hai.

1️⃣1️⃣ Environment variables (Security concept 🔐)

❌ Password code me mat likho
✅ .env file use karo

npm install dotenv

.env
EMAIL=your@gmail.com
PASS=app_password

Code:
require("dotenv").config();

auth: {
  user: process.env.EMAIL,
  pass: process.env.PASS
}

1️⃣2️⃣ Dynamic Email (User ke data ke saath)
function sendWelcome(email, name) {
  transporter.sendMail({
    to: email,
    subject: "Welcome",
    html: `<h2>Hello ${name}</h2><p>Welcome to our app</p>`
  });
}

1️⃣3️⃣ Nodemailer with Express (REAL WORLD)
app.post("/signup", (req, res) => {
  const { email, name } = req.body;

  sendWelcome(email, name);
  res.send("User registered");
});

1️⃣4️⃣ Attachments (PDF, image, etc)
attachments: [
  {
    filename: "file.pdf",
    path: "./file.pdf"
  }
]

1️⃣5️⃣ CC, BCC (Theory)
cc: "manager@gmail.com",
bcc: "admin@gmail.com"

1️⃣6️⃣ Async / Await version (Professional)
async function sendMail() {
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(info.messageId);
  } catch (err) {
    console.log(err);
  }
}

1️⃣7️⃣ OTP Email System (ADVANCED 🔥)
const otp = Math.floor(100000 + Math.random() * 900000);

transporter.sendMail({
  to: email,
  subject: "OTP Verification",
  html: `<h2>Your OTP is ${otp}</h2>`
});

1️⃣8️⃣ Common Errors (Interview question)

❌ Invalid login
✔️ App password issue

❌ Email not sending
✔️ Less secure app / SMTP config

1️⃣9️⃣ Nodemailer best practices (ADVANCED)

✅ Use env variables
✅ Use HTML templates
✅ Queue emails (later)
✅ Retry logic
✅ Separate email service file

2️⃣0️⃣ Final Summary (Exam ready ✍️)

Nodemailer uses SMTP

Transporter = SMTP connection

Mail options = email content

sendMail() = send email

Supports text, HTML, attachments

Works async


🔐 OTP Authentication System (Node.js + Express + MongoDB + Nodemailer)
📌 Features jo hum banayenge

Send OTP on Email

Store OTP in DB

OTP expiry (valid for limited time)

Verify OTP

JWT token generate after verification

Clean middleware & routes

Theory explanation (likhne layak)

🧠 Overall Flow (samajhne ke liye)
User → /send-otp → Email OTP
User → /verify-otp → OTP check → JWT token

1️⃣ MongoDB Schema (OTP Store karne ke liye)
const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true
  },
  otp: {
    type: Number,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true
  }
});

module.exports = mongoose.model("Otp", otpSchema);

🧠 Theory

OTP ko database me temporarily store kiya jata hai with expiry time taaki security maintain rahe.

2️⃣ Nodemailer Setup (Gmail)
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.APP_PASSWORD   // Gmail App Password
  }
});

module.exports = transporter;


⚠️ Important

Gmail → 2-step verification ON

App password generate karo

Normal Gmail password ❌ use mat karna

3️⃣ Send OTP API (/send-otp)
Route
app.post("/send-otp", sendOtp);

Controller
const Otp = require("./models/Otp");
const transporter = require("./mailer");

const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const otp = Math.floor(100000 + Math.random() * 900000);

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "OTP Verification",
      html: `<h2>Your OTP is ${otp}</h2>`
    });

    await Otp.create({
      email,
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes
    });

    res.json({ message: "OTP sent successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

🧠 Theory

OTP generate karke email par bheja jata hai aur database me expiry ke saath store kiya jata hai.

4️⃣ Verify OTP API (/verify-otp)
Route
app.post("/verify-otp", verifyOtp);

Controller
const jwt = require("jsonwebtoken");

const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = await Otp.findOne({ email });

    if (!record) {
      return res.status(400).json({ message: "OTP not found" });
    }

    if (record.expiresAt < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    if (record.otp != otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // OTP verified → delete OTP
    await Otp.deleteOne({ email });

    // Generate JWT
    const token = jwt.sign(
      { email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "OTP verified",
      token
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

5️⃣ JWT Auth Middleware (Protected Routes ke liye)
const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    const token = req.header("Authorization")?.split(" ")[1];

    if (!token) return res.status(401).json({ message: "No token" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = auth;

6️⃣ Protected Route Example
app.get("/profile", auth, (req, res) => {
  res.json({
    message: "Welcome",
    user: req.user
  });
});

🧪 Postman Testing Order
1️⃣ Send OTP
POST /send-otp
{
  "email": "test@gmail.com"
}

2️⃣ Verify OTP
POST /verify-otp
{
  "email": "test@gmail.com",
  "otp": 123456
}

3️⃣ Access Protected API
Authorization: Bearer <JWT_TOKEN>

✍️ Exam / Interview Theory (Direct likhne layak)

OTP-based authentication is a secure mechanism where a one-time password is generated and sent to the user's email or phone.
The OTP is stored temporarily with an expiration time.
Upon successful verification, a JWT token is generated for session management.

🚀 Real-world Improvements

Rate limiting (OTP spam se bachne ke liye)

Hash OTP before storing

Redis instead of MongoDB (faster expiry)

Separate email service


Aight 😄
Forgot Password flow ab bilkul industry-style, simple + secure, aur samajhne layak theory ke saath bana dete hain.
Isko tu project, viva, interview sab jagah use karega 🔥

🔐 Forgot Password Flow (Node.js + OTP + Email)
🧠 Real-World Flow (pehle dimag me bitha le)
User → Enter Email
     → OTP Send
     → OTP Verify
     → Set New Password
     → Login with new password


👉 Important rule
❌ Password direct email pe kabhi nahi bhejte
✅ OTP verify karke user khud new password set karta hai

📂 APIs jo banenge
Step	API
1	/forgot-password
2	/verify-forgot-otp
3	/reset-password
1️⃣ User Schema (Password hashed)
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("User", userSchema);

2️⃣ Forgot Password → Send OTP
Route
app.post("/forgot-password", forgotPassword);

Controller
const User = require("./models/User");
const Otp = require("./models/Otp");
const transporter = require("./mailer");

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Password Reset OTP",
      html: `<h2>Your OTP is ${otp}</h2>`
    });

    await Otp.deleteMany({ email }); // old OTP remove

    await Otp.create({
      email,
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000
    });

    res.json({ message: "OTP sent for password reset" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

🧠 Theory

User ke email par OTP bheja jata hai taaki confirm ho sake ki actual owner hi password reset kar raha hai.

3️⃣ Verify Forgot Password OTP
Route
app.post("/verify-forgot-otp", verifyForgotOtp);

Controller
const verifyForgotOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = await Otp.findOne({ email });

    if (!record) {
      return res.status(400).json({ message: "OTP not found" });
    }

    if (record.expiresAt < Date.now()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    if (record.otp != otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    res.json({ message: "OTP verified, now reset password" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

4️⃣ Reset Password (Final Step 🔐)
Route
app.post("/reset-password", resetPassword);

Controller
const bcrypt = require("bcrypt");

const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    const record = await Otp.findOne({ email });
    if (!record) {
      return res.status(400).json({ message: "OTP verification required" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await User.updateOne(
      { email },
      { password: hashedPassword }
    );

    await Otp.deleteOne({ email });

    res.json({ message: "Password reset successful" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

🧪 Postman Testing Order (VERY IMPORTANT)
1️⃣ Forgot Password
POST /forgot-password
{
  "email": "test@gmail.com"
}

2️⃣ Verify OTP
POST /verify-forgot-otp
{
  "email": "test@gmail.com",
  "otp": 123456
}

3️⃣ Reset Password
POST /reset-password
{
  "email": "test@gmail.com",
  "newPassword": "NewStrongPass@123"
}

✍️ Exam / Viva Theory (Ready-Made)

Forgot password flow uses OTP-based verification to ensure security.
The system sends a one-time password to the registered email.
After OTP verification, the user is allowed to set a new password, which is stored in encrypted form.

🚀 Industry Improvements (Bolne layak)

OTP hashing

Redis for OTP expiry

Rate limiting

Password strength validation

Single-use OTP

🔥 Interview One-Liners

Q: Why OTP instead of link?
A: OTP is short-lived and reduces phishing risk.

Q: Why hash password?
A: To protect user credentials even if DB is compromised.

Bhai 🔥
Ab tera auth system complete ho gaya.
*/