import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Profile from "./components/Profile";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  const [activePage, setActivePage] =
    useState("home");

  return (
    <>
      <Navbar setActivePage={setActivePage} />

      <div className="container">
        {activePage === "home" && <Home />}

        {activePage === "profile" && (
          <Profile />
        )}

        {activePage === "contact" && (
          <Contact />
        )}
      </div>
    </>
  );
}

export default App;