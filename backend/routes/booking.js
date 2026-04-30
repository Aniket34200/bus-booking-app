const express = require("express");
const router = express.Router();
const db = require("../db");

// Create booking
router.post("/book", (req, res) => {
  const { name, from_city, to_city, seats } = req.body;

  const sql = "INSERT INTO bookings (name, from_city, to_city, seats) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, from_city, to_city, seats], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Booking Successful!" });
  });
});

// Get bookings
router.get("/bookings", (req, res) => {
  db.query("SELECT * FROM bookings", (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});

module.exports = router;