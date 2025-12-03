const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Item = require("./models/Item");
const itemsRoute = require("./routes/item");

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = "mongodb://127.0.0.1:27017/mean_hard_list";

const PORT = process.env.PORT || 3000;

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("Mongo connected");

    // seed database with hardcoded items if empty
    const count = await Item.countDocuments();
    if (count === 0) {
      await Item.insertMany([
        { name: "Product A", description: "First product" },
        { name: "Product B", description: "Second product" },
        { name: "Product C", description: "Third product" },
      ]);
      console.log("Seeded DB with default items");
    }
  })
  .catch((err) => console.error("Mongo connection error", err));

app.use("/api/items", itemsRoute);

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
