const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.get("/hello", (req, res) => {
  res.json({ message: "Hello from Backend Server!" })
})

// VERY IMPORTANT:
// Make sure to set the PORT environment variable before running the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});