import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ShoppingCart from "./pages/ShoppingCart";
import TodoApp from "./pages/TodoApp";

function App() {
  return (
    <div className="app-root">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/cart" replace />} />
          <Route path="/cart" element={<ShoppingCart />} />
          <Route path="/todo" element={<TodoApp />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
