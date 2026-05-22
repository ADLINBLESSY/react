import "./Dashboard.css"
import { useState } from "react"

function Dashboard() {

  const [search, setSearch] = useState("")

  const [crimes, setCrimes] = useState([

    {
      id: 1,
      title: "Cyber Attack",
      location: "Chennai",
      date: "12-05-2026",
      status: "Pending"
    },

    {
      id: 2,
      title: "Bank Fraud",
      location: "Coimbatore",
      date: "14-05-2026",
      status: "Investigating"
    },

    {
      id: 3,
      title: "Mobile Theft",
      location: "Madurai",
      date: "18-05-2026",
      status: "Resolved"
    }

  ])

  const deleteCrime = (id) => {

    const updatedCrimes =
      crimes.filter(
        (crime) => crime.id !== id
      )

    setCrimes(updatedCrimes)

  }

  const filteredCrimes =
    crimes.filter((crime) =>
      crime.title
      .toLowerCase()
      .includes(search.toLowerCase())
    )

  return (

    <div className="dashboard-container">

      {/* Navbar */}

      <nav className="dashboard-nav">

        <h2>
          Crime Management
        </h2>

        <a href="/">
          Logout
        </a>

      </nav>

      {/* Title */}

      <h1 className="dashboard-title">
        Crime Dashboard
      </h1>

      {/* Search */}

      <input
        type="text"
        placeholder="Search Crime..."
        className="search-box"
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {/* Table */}

      <table>

        <thead>

          <tr>

            <th>Crime</th>

            <th>Location</th>

            <th>Date</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {
            filteredCrimes.map((crime) => (

              <tr key={crime.id}>

                <td>{crime.title}</td>

                <td>{crime.location}</td>

                <td>{crime.date}</td>

                <td>{crime.status}</td>

                <td>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteCrime(crime.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>

  )

}

export default Dashboard