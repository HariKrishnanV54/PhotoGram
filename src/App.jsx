import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import View from "./pages/View";
import ManageStore from "./pages/ManageStore";
import PageNotFound from "./pages/PageNotFound";
import PreLoading from "./components/PreLoading";

function App() {
  const [isloading, setLoading] = useState(true);

  setTimeout(() => {
    setLoading(false);
  }, 3000);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isloading ? <PreLoading /> : <Home />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/view/:id" element={<View />} />
        <Route path="/manage" element={<ManageStore />} />
        <Route path="/*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;