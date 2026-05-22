import "./Addcrime.css"
console.log("Addcrime Loaded")
import { useState } from "react"
import axios from "axios"

export default function Addcrime() {

  const [title, setTitle] = useState("")
  const [location, setLocation] = useState("")
  const [date, setDate] = useState("")
  const [description, setDescription] = useState("")

  const addCrime = async () => {

    console.log("Button Clicked")

    try {

      const response = await axios.post(
        "http://localhost:5000/addcrime",
        {
          title: title,
          location: location,
          date: date,
          description: description
        }
      )

      console.log(response)

      alert("Crime Added Successfully")

    }

    catch (error) {

      console.log(error)

      alert("Error Adding Crime")

    }

  }

  return (

    <div className="addcrime-container">

      <div className="addcrime-form">

        <h1>Add Crime</h1>

        <input
          type="text"
          placeholder="Crime Title"
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Location"
          onChange={(e) =>
            setLocation(e.target.value)
          }
        />

        <input
          type="date"
          onChange={(e) =>
            setDate(e.target.value)
          }
        />

        <textarea
          placeholder="Description"
          onChange={(e) =>
            setDescription(e.target.value)
          }
        ></textarea>

        <button
          type="button"
          onClick={addCrime}
        >
          Submit Crime
        </button>

      </div>

    </div>

  )

}