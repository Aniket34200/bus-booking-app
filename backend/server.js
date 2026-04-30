require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bookingRoutes = require("./routes/booking");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", bookingRoutes);

app.get("/", (req, res) => {
  res.send("Bus Booking API Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});