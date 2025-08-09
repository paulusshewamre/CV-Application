import React from "react";
import "./App.css";
import General from "./components/general/General";
import Education from "./components/education/Education";
import Experience from "./components/Experience/Experience";
const App = () => {
  return (
    <div>
      <div className="header">
        <h1>My CV</h1>
        <p>Welcome to my CV application!</p>
      </div>
      <hr />
      <div className="cv-sections">
        <General />
        <Education />
        <Experience />
      </div>
    </div>
  );
};

export default App;
