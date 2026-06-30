// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import "./index.css";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap/dist/js/bootstrap.bundle.min";
// import Home from "./components/Home";
// const params = new URLSearchParams(window.location.search);

// const token = params.get("token");

// if (token) {
//   localStorage.setItem("token", token);
//   window.history.replaceState({}, "", "/");
// }
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <Routes>
//         <Route path="/*" element={<Home />} />
//       </Routes>
//     </BrowserRouter>
//   </React.StrictMode>,
// );

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import Home from "./components/Home";

console.log("Current URL:", window.location.href);

const params = new URLSearchParams(window.location.search);

console.log("Search Params:", window.location.search);

const token = params.get("token");

console.log("Token from URL:", token);

if (token) {
  localStorage.setItem("token", token);
  console.log("Saved Token:", localStorage.getItem("token"));

  window.history.replaceState({}, "", "/");
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
