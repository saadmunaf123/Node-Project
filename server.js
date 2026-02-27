const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Schema
const ProjectSchema = new mongoose.Schema({
  firstName: String,
  lastName: String
});

const Project = mongoose.model("Project", ProjectSchema);

// Route
app.post("/submit", async (req, res) => {
  try {
    const user = new Project({
      firstName: req.body.firstName,
      lastName: req.body.lastName
    });

    await user.save();

    res.send("Data saved successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

// Connect DB then start server
mongoose.connect(
  "mongodb+srv://saadmunafbangi123_db_user:9l6MrutweLNugN0P@smart-campus.6m49ohj.mongodb.net/node?retryWrites=true&w=majority"
)
.then(() => {
  console.log("MongoDB connected");

  app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });
})
.catch(err => console.log(err));