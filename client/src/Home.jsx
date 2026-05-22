import React from "react";
import "./Home.css";

function Home() {

  return (

    <div className="home">

      {/* Navbar */}
      <nav className="navbar">

        <h1
          className="logo"
          data-aos="zoom-in"
        >
          Crime Management System
        </h1>

        <ul className="nav-links">

          <li>
            <a href="/">HOME</a>
          </li>

          <li>
            <a href="/login">LOGIN</a>
          </li>

          <li>
            <a href="/dashboard">DASHBOARD</a>
          </li>

          <li>
            <a href="/addcrime">ADD CRIME</a>
          </li>

        </ul>

      </nav>

      {/* Hero Section */}
      <div className="hero">

        <h1
          className="title"
          data-aos="fade-up"
        >
          Crime Management
          <br />
          System
        </h1>

        <div
          className="line"
          data-aos="zoom-in"
        ></div>

        <p
          className="subtitle"
          data-aos="fade-up"
        >
          Cyber Crime Reporting and Investigation Platform

          <br />

          with Secure Real-Time Monitoring
        </p>

        <button
          className="btn"
          data-aos="flip-left"
        >
          REPORT CRIME
        </button>

      </div>

    </div>

  )

}

export default Home;