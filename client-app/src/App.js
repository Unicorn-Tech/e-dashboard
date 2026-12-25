import React from "react";
import "./App.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import SignUp from "./components/SignUp";
import { BrowserRouter, Route, Routes } from "react-router-dom";
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<h1>Product Listing component</h1>}></Route>
          <Route path="/add" element={<h1>Add Product component</h1>}></Route>
          <Route
            path="/update"
            element={<h1>Update Product component</h1>}
          ></Route>
          <Route path="/logout" element={<h1>Logout component</h1>}></Route>
          <Route path="/profile" element={<h1>Profile component</h1>}></Route>
          <Route path="/signup" element={<SignUp />} ></Route>
        </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  );
}

export default App;
