const mongoose=require("mongoose");
const bcrypt=require("bcrypt");
const ts=new mongoose.Schema({
    FirstName:{
        type: String,
        required: [true,"first name is required"],
        minlength:[5,"first name must be 5 characters long"],
        lowercase: true,
        trim: true, // if the user gives extra space at starting or ending it will automatically  remove it
        maxlength: [20,"first name should be less than or equal to 20 characters long"]

    },
    LastName:{
        type: String,
        required: [true,"last name is required"],
        minlength:[5,"last name must be 5 characters long"],
        lowercase: true,
        trim: true, // if the user gives extra space at starting or ending it will automatically  remove it
        maxlength: [20,"last name should be less than or equal to 20 characters long"]

    },
    MobileNumber:{
        type: String,
        required: [true,"Phone number is required"],
        trim: true, // if the user gives extra space at starting or ending it will automatically  remove it
        unique:[true,"Phone number is already in use"],
        minlength:[10,"phone number must be 10 characters long"],
        maxlength:[10,"phone number must be 10 characters long"]
    },
    Email:{
        type: String,
        required: [true,"Email id is required"],
        trim: true, // if the user gives extra space at starting or ending it will automatically  remove it
        unique:[true,"Email id is already in use"],
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'Please enter a valid email address']
    },
    Password:{
        type: String,
        required: [true,"password is required"],
        minlength: [6,'password must be 6 characters long']
    }
},{
    timestamps: true
}
);
ts.pre('save',async function(){
    // here u can modify your user before it is saved to mongodb
    console.log("executing pre save hook");
    console.log(this);
    const hashedpassword= await bcrypt.hash(this.Password,10);
    console.log(hashedpassword);
    this.Password=hashedpassword;
    console.log(this);
    console.log("existing pre save hook");
})
const user=mongoose.model("User",ts);// collection
module.exports=user;

// hooks are like middleware which are executed before or after certain operations
// here we are using pre save hook which is executed before saving a user to the database
// in this hook we are hashing the password before saving it to the database using bcrypt library
// it is a good practice to hash the password before saving it to the database for security reasons
// it is also called lifecycle events
// it is also called triggered events
// mongoose provides us with pre and post hooks for various operations like save, update, delete etc.
// hum is hashing ko pehle bhi kar sakte thai jab user details bhej rhe thai lekin agr humne regex pattern diya hota password ke liye  mongoose m to wo match nahi karta aur error aa jata
// isliye humne yaha pre save hook use kiya hai taaki hum password ko hash kar sake bina kisi validation error ke
// kyunki ye just ek function hai jo humne define kiya hai to isme hum async await use kiya h aur databse m save hone se pehle password ko hash kar diya
// jo validation humne schema m di hai wo ispe apply hogi uske baad ye hook chalega
// ye validation sirf mongoose level pr h na ki mongodb level pr
/*
⭐ bcrypt = Password ko scramble karne wali machine

Socho tumhara password hai:

👉 harsh123

Agar hacker tumhara database hack kar le aur usme plain password likha mila to?
Isliye hum password ko scramble (toda-moda) karke store karte hain.

Bcrypt kya karta hai?

🔥 Step 1: Salt (extra masala)

Bcrypt pehle tumhare password me random string add karta hai:

harsh123 + XyZ90AbC  (salt)

🔥 Step 2: Mix/Hash

Phir bcrypt isko itna mix karta hai ki koi samajh hi nahi sakta.

Output kuch aisa ban jata:

$2b$10$8mee9d8Fn9LafdJq2LjRnif


Yeh hashed password hota hai.
Yahi tum database me store karte ho.

⭐ Login ke time kya hota hai?

Suppose hashed password DB me store hai:

$2b$10$8mee9d8Fn9LafdJq2LjRnif


User dubara login me likhta hai:

👉 harsh123

Bcrypt kya karega?

✔ same salt use karega
✔ dubara hashing karega
✔ dono hashing ko compare karega

Agar match → login success

Agar match nahi → invalid password

⭐ Ultra Simple Example (Node.js)
Hash password:
const bcrypt = require("bcrypt");

const password = "harsh123";

bcrypt.hash(password, 10, (err, hashed) => {
  console.log("Hashed Password:", hashed);
});

Compare password:
bcrypt.compare("harsh123", hashedPassword, (err, result) => {
  console.log("Password Match:", result);
});


result true → password sahi
false → password galat

⭐ In 1 line:
bcrypt = ek tool jo password ko unreadable form me convert kar deta hai taaki koi usko chura na sake


⭐ Your Code (Pre Save Hook)
ts.pre('save',async function(){
    // here u can modify your user before it is saved to mongodb
    console.log("executing pre save hook");
    console.log(this);
    const hashedpassword= await bcrypt.hash(this.password,10);
    console.log(hashedpassword);
    this.password=hashedpassword;
    console.log(this);
    console.log("existing pre save hook");
})

⭐ Step-by-Step Explanation (Hinglish)
🔹 ts.pre('save', async function() { ... })

Yeh function document save hone se pehle call hota hai.

Jaise hi user User.save() call karega → yeh hook run karega.

🔹 this = current user document

Inside the pre-save hook:

👉 this = woh user object jo DB me save hone wala hai.

Example:

{
  username: "harsh",
  password: "harsh123"
}


Isliye tum log console.log(this) dekh rahe ho.

🔹 Hashing the password
const hashedpassword = await bcrypt.hash(this.password,10);


Matlab:

Jo password user ne diya (this.password)

Usko bcrypt se hash karo

10 = salt rounds

Output kuch aisa:

$2b$10$1h4xmT7sd...

🔹 Replace plain password with hashed password
this.password = hashedpassword;


Ye important step hai!

User ne jo password diya:

harsh123


Usko replace karke store karenge:

$2b$10$8mdvsdf3982...


Ab DB me actual plain password kabhi save nahi hota — hashing ho chuka hota.




🔐 JWT kya hai?

JWT = JSON Web Token

Ye ek secure token hai jo user ko authenticate karne ke liye use hota hai.

Jab user login hota hai → server ek JWT generate karta hai → user ko bhejta hai.

User har request me ye token bhejta hai → server verify karta hai ki request authorized hai ya nahi.

⭐ JWT Structure

JWT me 3 parts hote hain (dot . se separate):

header.payload.signature


Header

Token type aur algorithm define karta hai

{ "alg": "HS256", "typ": "JWT" }


Payload

User info (claims) store karta hai

{ "id": "12345", "email": "harsh@gmail.com" }


Signature

Header + Payload + Secret key ka hash

Server verify karne ke liye use karta hai

Example token:

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMyIsImVtYWlsIjoiaGFyc2hAZ21haWwuY29tIiwiaWF0IjoxNjg4Njk0ODAwfQ.NzNf8Fgk...

🔥 JWT ka flow (signup/login)

User login karta hai → username + password

Server password check karta hai (bcrypt.compare())

Agar correct → server JWT generate karta hai

Server token user ko bhejta hai

User har protected API request me Authorization header me token bhejta hai

Server verify karta hai → access allow ya deny

🧑‍💻 Node.js + JWT Example
Install JWT
npm install jsonwebtoken

Generate token (login)
const jwt = require("jsonwebtoken");

function generateToken(user) {
  const payload = {
    id: user._id,
    email: user.Email
  };

  const token = jwt.sign(payload, "MY_SECRET_KEY", { expiresIn: "1h" });
  return token;
}


"MY_SECRET_KEY" → server secret (hamesha env variable me rakho)

expiresIn → token ka valid time

Verify token (middleware)
const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1]; // "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, "MY_SECRET_KEY");
    req.user = decoded; // user info aage route me use kar sakte ho
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid Token" });
  }
}

Usage in route
const express = require("express");
const router = express.Router();

router.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: "Hello " + req.user.email });
});

⭐ Summary (Hinglish)

JWT = token jo user authentication ke liye use hota hai

Token 3 parts ka hota hai: header, payload, signature

Server token generate karta hai login me

Token ko har protected route me bhejte ho → server verify karta hai

JWT secure hai, kyunki secret key se sign hota hai
*/

/*
🧩 EXPRESS-VALIDATOR — FULL DEEP DIVE
1️⃣ Install & Setup
npm install express express-validator

const express = require("express");
const { body, validationResult } = require("express-validator");

const app = express();
app.use(express.json());

2️⃣ Validation Kya Hai?

Validation = input ka check karna

Kya user ne sahi data dala ya nahi

🔹 Basic Example
app.post("/register", [
  body("email").isEmail().withMessage("Invalid email"),
  body("password").isLength({ min: 6 }).withMessage("Password too short")
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  res.json({ message: "Validation passed" });
});


✅ Postman Test:

{ "email": "abc", "password": "123" } → Error

{ "email": "abc@gmail.com", "password": "123456" } → Validation passed

3️⃣ Common Validators
Validator	Use Case
isEmail()	Email format check
isLength({ min, max })	String length
notEmpty()	Field required
isInt()	Integer check
isFloat()	Float check
isStrongPassword()	Password strong?
matches(regex)	Regex match
isMobilePhone("en-IN")	Indian phone number
🔹 Example: Multiple Validators
app.post("/profile", [
  body("username").notEmpty().withMessage("Username required"),
  body("age").isInt({ min: 18 }).withMessage("Age must be >= 18"),
  body("phone").isMobilePhone("en-IN").withMessage("Invalid phone")
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  res.json({ message: "All fields valid" });
});

4️⃣ Sanitization Kya Hai?

Sanitization = input clean karna

Example: extra spaces remove, lowercase, escape HTML

🔹 Common Sanitizers
Sanitizer	Use Case
.trim()	Extra spaces remove
.escape()	< > & convert → safe
.toLowerCase()	Lowercase string
.normalizeEmail()	Email clean & lowercase
.stripLow()	ASCII control chars remove
🔹 Example: Sanitization
app.post("/comment", [
  body("username").trim().escape(),
  body("email").isEmail().normalizeEmail()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  res.json({ message: "Clean input", data: req.body });
});


✅ Postman Test:

Input:

{
  "username": "  <Harsh>  ",
  "email": "ABC@GMAIL.com "
}


Output:

{
  "message": "Clean input",
  "data": {
    "username": "&lt;Harsh&gt;",
    "email": "abc@gmail.com"
  }
}


Spaces removed

HTML escaped

Email normalized

5️⃣ Combining Validation + Sanitization
app.post("/signup", [
  body("username").notEmpty().trim().escape(),
  body("email").isEmail().normalizeEmail(),
  body("password").isLength({ min: 6 })
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  res.json({ message: "Validation & Sanitization passed", data: req.body });
});


✅ Flow in Postman:

User sends dirty input

Validator checks rules → errors if any

Sanitizer cleans data

Clean + valid → process further

🔑 Quick Memory

Validation → Check rules → valid/invalid

Sanitization → Clean rules → safe data

validationResult(req) → Catch errors

Always chain validators + sanitizers before route handler

🔥 Tip

Always validate first, then sanitize

Custom error messages = better UX

Use normalizeEmail + trim for login/register forms
*/

/*
2️⃣ Express-validator actually karta kya hai?

express-validator = middleware factory

Matlab:

Ye route se pehle request ko check karta hai

req.body, req.params, req.query ko validate karta hai

Error ko store karta hai, response khud nahi bhejta

❗ Express-validator response nahi bhejta, sirf data validate karta hai

3️⃣ Ab tumhara main doubt clear karte hain 👇

"Route handler me validationResult(req) use kar hi rahe hain
to pehle middleware kyun chahiye?"

🔥 Answer:

Middleware rules lagata hai,
Route handler result read karta hai

Dono ka role alag hai.

4️⃣ Real life example 🧠
🎓 Exam analogy

Teacher → question check karta hai (middleware)

Result sheet → marks store hote hain

Principal → result declare karta hai (route handler)

Middleware = checking
Route handler = decision making

5️⃣ Code ke saath samjho (MOST IMPORTANT)
📁 Route file
const { body, validationResult } = require("express-validator");

app.post(
  "/register",

  // 🔹 1. MIDDLEWARE (rules)
  [
    body("email")
      .notEmpty().withMessage("Email required")
      .isEmail().withMessage("Invalid email"),

    body("password")
      .isLength({ min: 6 }).withMessage("Password too short")
  ],

  // 🔹 2. ROUTE HANDLER
  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    // validation passed
    res.send("User registered successfully");
  }
);

6️⃣ Middleware ka kaam EXACTLY kya hua?
🔹 Middleware ne kya kiya?

req.body.email check ki

req.body.password check ki

Agar galat hai → error ko internal list me store kar diya

👉 Request ko roka nahi
👉 Response nahi bheja

🔹 Route handler ne kya kiya?

validationResult(req) se error nikale

Agar error → response bhej diya

Agar error nahi → next logic execute

7️⃣ Agar middleware hata do to kya hoga? 😮
app.post("/register", (req, res) => {
  const errors = validationResult(req);
  console.log(errors); // ❌ always empty
});


👉 Kyunki kisi ne validation rules hi nahi lagaye

8️⃣ Middleware ko alag file me kyun rakhte hain? (Best Practice)
// validators/userValidator.js
exports.registerValidator = [
  body("email").isEmail(),
  body("password").isLength({ min: 6 })
];

app.post("/register", registerValidator, controller);


👉 Clean code
👉 Reusable
👉 Professional structure

9️⃣ One-line me yaad rakhna 🧠

Middleware rules lagata hai,
route handler result padhta hai
*/