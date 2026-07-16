import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { Provider } from "react-redux";
import "./index.css";
import { store } from "./Redux/store.js";
import BannerProvider from "./context/BannerProvider.jsx";
// import { PersistGate } from "redux-persist/integration/react";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BannerProvider>
        <App />
      </BannerProvider>
    </Provider>
  </React.StrictMode>
);
