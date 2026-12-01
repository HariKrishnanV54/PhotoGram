import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import PhotoStore from "./redux/slice/PhotoStore";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={PhotoStore}>
      <App />
    </Provider>
  </StrictMode>
);