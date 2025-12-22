  import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import { CourseProvider } from "./context/CourseContext";
import reportWebVitals from "./reportWebVitals";

ReactDOM.render(
  <React.StrictMode>
    <CourseProvider>
      <App />
    </CourseProvider>
  </React.StrictMode>,
  document.getElementById("root")
);

reportWebVitals();
