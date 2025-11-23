import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Beranda from "./pages/Beranda"

function App() {
  return(

      <div className="d-flex flex-column" style={{ minHeight: "100vh" }}>
      <Navbar />
      <div className="flex-grow-1" style={{ paddingTop: "70px", paddingBottom: "70px" }}>
        <Beranda /> 
      </div>

        <Footer />
      </div>
  )
}

export default App;