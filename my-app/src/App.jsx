import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Disasters from "./components/Disasters";
import Guides from "./components/Guides";
import Resources from "./components/Resources";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Disasters />
      <Guides />
      <Resources />
      <Contact />
    </>
  );
}

export default App;
