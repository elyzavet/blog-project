const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const postRoutes = require("./routes/postRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const db =
  process.env.MONGODB_URI ||
  "mongodb+srv://sorano:Z6ByLyJ7OiRKMCrU@cluster0.nuyba5t.mongodb.net/blog?retryWrites=true&w=majority";

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(postRoutes);

mongoose
  .connect(db)
  .then(() => {
    console.log("Connected to DB");
    app.listen(PORT, () => {
      console.log(`Server has been started on PORT ${PORT}...`);
    });
  })
  .catch((error) => {
    console.error("DB connection error:", error);
  });