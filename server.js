const express = require("express");
const twilio = require("twilio");
require("dotenv").config();

const app = express();
app.use(express.json());

// Twilio client
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);



// Route to send SMS
app.get("/send-sms", async (req, res) => {
  try {
    const message = await client.messages.create({
      body: "Hi Iam Ethical Hacker",
      from: process.env.TWILIO_PHONE,
      to: "+91xxxxxxxxxxxxx" // your verified number
    });

    res.send("SMS sent! ID: " + message.sid);
  } catch (error) {
    console.error(error);
    res.send("Error sending SMS");
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});