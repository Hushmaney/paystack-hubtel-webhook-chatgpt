
const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Paystack Webhook Endpoint
app.post("/api/paystack-webhook", (req, res) => {
  console.log("Paystack webhook received:", req.body);
  res.sendStatus(200);
});

// Hubtel Webhook Endpoint
app.post("/api/hubtel-webhook", (req, res) => {
  console.log("Hubtel webhook received:", req.body);
  res.sendStatus(200);
});

app.get("/", (req, res) => {
  res.send("Paystack + Hubtel Webhook Server Running ✅");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
