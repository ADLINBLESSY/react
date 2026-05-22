const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// MongoDB Connection
mongoose.connect(
  "mongodb://127.0.0.1:27017/crimedb"
)

.then(() => {

  console.log("MongoDB Connected")

})

.catch((err) => {

  console.log(err)

})

// Schema
const crimeSchema = new mongoose.Schema({

  title: String,
  location: String,
  date: String,
  description: String

})

// Model
const Crime = mongoose.model(
  "Crime",
  crimeSchema
)

// Home Route
app.get("/", (req, res) => {

  res.send("Backend Running Successfully 🚀")

})

// Add Crime
app.post("/addcrime", async (req, res) => {

  try {

    console.log(req.body)

    const newCrime = new Crime(req.body)

    await newCrime.save()

    res.send("Crime Added Successfully")

  }

  catch (error) {

    console.log(error)

    res.status(500).send("Error Adding Crime")

  }

})

// Get Crimes
app.get("/getcrimes", async (req, res) => {

  try {

    const crimes = await Crime.find()

    res.json(crimes)

  }

  catch (error) {

    console.log(error)

    res.status(500).send("Error")

  }

})

// Delete Crime
app.delete(
  "/deletecrime/:id",
  async (req, res) => {

    try {

      await Crime.findByIdAndDelete(
        req.params.id
      )

      res.send(
        "Crime Deleted Successfully"
      )

    }

    catch (error) {

      console.log(error)

      res.status(500).send("Error")

    }

})

// Server
app.listen(5000, () => {

  console.log(
    "Server running on port 5000"
  )

})