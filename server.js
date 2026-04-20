const express = require("express");
const app = express();

app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Riva AI Server Running ✅");
});

// chat route
app.post("/chat", (req, res) => {
  const userMessage = req.body.message;
  res.json({ reply: "You said: " + userMessage });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server started...");
});
