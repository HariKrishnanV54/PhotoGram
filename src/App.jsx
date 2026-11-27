import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import ManageStore from "./pages/ManageStore";
import Footer from "./components/Footer";
import PageNotFound from "./pages/PageNotFound";
import View from "./pages/View";

function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">
    
      <div className="flex-1 flex flex-col">
        
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/*" element={<PageNotFound />} />
            <Route path="/manage" element={<ManageStore />} />
            <Route path="/view/:id" element={<View />} />
          </Routes>
        </main>
        <Footer/>
      </div>
    </div>
  );
}

export default App;