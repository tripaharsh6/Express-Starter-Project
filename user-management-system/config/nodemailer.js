const nodemailer=require("nodemailer");
const {email,password}=require("./serverconfig.js");
const transporter=nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth:{
    user:email,
    pass:password
  }
})
const sendmail = async (req,res,next) => {
  try {
    const otp=Math.floor(100000 + Math.random() * 900000);
    const info = await transporter.sendMail({
        from:email,
        to:req.body.Email,
        subject:"otp for verification",
        html:`<h1>OTP for verification is ${otp}</h1>`
    });
    console.log("Mail sent:", info.response);
  } catch (err) {
    console.log("Error:", err);
  }finally{
    //console.log(email+" "+password);
    next();
  }
};

module.exports = sendmail;

/*
🧠 Pehle ek simple rule yaad rakh

👉 Callback ke andar return likhne se bahar kuch return nahi hota
👉 Async ka result lene ke liye return sirf async/await ke saath kaam karta hai

Ab iska matlab samjhte hain.

🎯 Real-life analogy (sabse important)

Soch:

Tu hotel gaya

Order diya: “Bhai ek pizza”

Waiter bola: “Baad me laaunga”

Case 1: Tu turant poochta hai
Pizza kahan hai?


👉 Waiter: “Abhi bana hi nahi” ❌

Case 2: Tu wait karta hai
Jab pizza aaye tab bata dena


👉 Ye callback / await hai ✅

🔴 Ab NodeMailer ka EXACT problem
Tu ye kar raha tha:
const sendmail = transporter.sendMail(mailoptions, (err, info) => {
  return info;
});

Tu soch raha:

“main info return kar raha hoon, to sendmail me aa jana chahiye”

Lekin reality 👇

sendMail() email bhejne me time leta hai

Callback baad me chalta hai

sendmail pehle hi assign ho chuka hota hai

Isliye:

console.log(sendmail); // undefined

🧪 Bilkul chhota example (samajhne ke liye)
function test() {
  setTimeout(() => {
    return 10;
  }, 1000);
}

const x = test();
console.log(x);

Output:
undefined


❓ Kyun?
👉 Kyunki return 10 andar ke function se hai
👉 test() se nahi

NodeMailer bhi EXACT same kaam karta hai

✅ Ab SIRF EK SAHI TARIQA (simple)
🔥 async / await (bas ye yaad rakh)
async function sendMail() {
  const info = await transporter.sendMail(mailoptions);
  return info;
}


Ab yahan:

await = “ruk ja jab tak mail na chali jaaye”

return info = real return

Use:

const result = await sendMail();
console.log(result.response);


✅ Ab kaam karega
✅ Ab info milega

❌ Ye kabhi kaam nahi karega (yaad rakh)
transporter.sendMail(mailoptions, (err, info) => {
  return info; ❌
});

🧠 Ek line me final clarity

Callback ke andar return karna useless hai, kyunki wo parent function se return nahi hota. Async result lene ke liye hamesha async/await ya callback use karna padta hai.
*/