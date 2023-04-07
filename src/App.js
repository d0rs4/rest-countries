import React, { useEffect } from "react";
import CountryDetails from "./components/CountryDetails";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Countries from "./components/Countries";
import { ThemeContextProvider } from "./contexts/ThemeContext";

function App() {
  useEffect(() => {
    document.body.classList.add("light-mode");
  }, []);
  return (
    <>
      <ThemeContextProvider>
        <Navbar />
        <Router>
          <Routes>
            <Route exact path="/" element={<Countries />} />
            <Route path="/countries/:name" element={<CountryDetails />} />
          </Routes>
        </Router>
      </ThemeContextProvider>
    </>
  );
}

export default App;
