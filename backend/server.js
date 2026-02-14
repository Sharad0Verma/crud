// express intialize
const express = require("express");   // express 
const mongoose = require("mongoose");  // require mongo

const cors = require("cors");
const User = require("./models/User");


const app = express();

app.use(cors());
app.use(express.json());  // req.bodY REd kRne k liye
// MongoDB Connection



mongoose.connect("mongodb://127.0.0.1:27017/taskDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));
// server testing

// register 
app.post("/add", async (req, res) => {
  try {
    const newUser = new User(req.body);  
    await newUser.save();
    res.json({ message: "User saved successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.delete("/delete/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User Deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

