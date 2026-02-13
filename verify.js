const jwt = require("jsonwebtoken");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJFbWFpbCI6InRyaWhpOTg3OTgxMThAZ21haWwuY29tIiwiaWF0IjoxNzY1MzU4ODA5LCJleHAiOjE3NjUzNjI0MDl9.84oZNLvX0EH8swZX-UL4U4Rsx4YgjrqB1TUnQrJOrnw";

// Decode without verifying
const decoded = jwt.decode(token);
console.log(decoded);
