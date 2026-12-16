// Starts the website (every screen size).
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

document.documentElement.classList.add("js");

// No StrictMode: site.js attaches its scroll and click handlers once, and StrictMode would run them twice in development.
createRoot(document.getElementById("root")).render(<App />);
