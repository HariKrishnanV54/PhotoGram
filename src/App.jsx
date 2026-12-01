import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Wishlist from "./pages/Wishlist";
import View from "./pages/View";
import ManageStore from "./pages/ManageStore";
import Subscribe from "./pages/Subscribe";
import PageNotFound from "./pages/PageNotFound";
import PreLoading from "./components/PreLoading";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <PreLoading />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/view/:id" element={<View />} />
        <Route path="/manage" element={<ManageStore />} />
        <Route path="/subscribe" element={<Subscribe />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;