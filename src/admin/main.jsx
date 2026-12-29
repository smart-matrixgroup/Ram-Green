// The owner's admin page (/sm-admin/). Separate from the website, so visitors never load it.
import { createRoot } from "react-dom/client";
import Admin from "./Admin.jsx";
import "./admin.css";

createRoot(document.getElementById("admin")).render(<Admin />);
