import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./Home"
import Login from "./Login"
import Dashboard from "./Dashboard"
import Addcrime from "./Addcrime"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/addcrime" element={<Addcrime />} />

      </Routes>

    </BrowserRouter>

  )

}

export default App