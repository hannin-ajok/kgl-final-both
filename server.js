const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
app.use(express.static("."));

mongoose
  .connect("mongodb://127.0.0.1:27017/kgl_inventory")
  .then(() => console.log("KGL Database Connected!"))
  .catch((err) => console.log("Database Error:", err));

const stockSchema = new mongoose.Schema({
  itemName: String,
  quantity: Number,
  dateAdded: { type: Date, default: Date.now },
});

const Stock = mongoose.model("Stock", stockSchema);

app.post("/api/add-stock", async (req, res) => {
  try {
    const newStock = new Stock(req.body);
    await newStock.save();
    res.status(200).send("Stock saved to Database!");
  } catch (err) {
    res.status(500).send("Error saving stock");
  }
});

app.get("/api/get-stock", async (req, res) => {
  try {
    const allStock = await Stock.find();
    res.json(allStock);
  } catch (err) {
    res.status(500).send("Error fetching stock");
  }
});

app.listen(3000, () => {
  console.log("KGL System is alive at http://localhost:3000");
});
