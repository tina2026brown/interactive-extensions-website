// connects reactDOM
import ReactDOM from "react-dom/client";
// grabs 1 named export from several others
import { BrowserRouter } from "react-router-dom";
// imports my main component
import App from "./App.jsx";

// finds empty element like div and puts the components inside.
// React will update page whenever the state switches.
ReactDOM.createRoot(document.getElementById("root")).render(
  /* used so any components can use routing to find different pages */
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>,
);
