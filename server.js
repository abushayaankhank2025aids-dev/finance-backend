const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.get("/hello", (req, res) => {
  res.json({ message: "Hello from Backend Server!" })
})

// VERY IMPORTANT:
app.listen(3000, "0.0.0.0", () => {
  console.log("Backend running on port 3000")
})
// backend updated