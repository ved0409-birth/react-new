import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Products from "./pages/Products";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <Header />
      <main>
        <Products />
      </main>
      <Footer />
    </div>
  );
};

export default App;
