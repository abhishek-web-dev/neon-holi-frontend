import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import EventInfo from "./components/EventInfo"
import Highlights from "./components/Highlights"
import Footer from "./components/Footer"
import Booking from "./components/Booking"
import Success from "./pages/Success"

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <EventInfo />
              <Highlights />
            </>
          }
        />

        <Route path="/book" element={<Booking />} />
        <Route path="/success" element={<Success />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
