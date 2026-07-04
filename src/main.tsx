import { createRoot } from "react-dom/client";
import "./index.css";
import Myheader from "./Home";
import Destination from "./Destination";
import Crew from "./Crew";
import Technology from "./Technology";
import { BrowserRouter, Route, Routes } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Myheader />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/Crew" element={<Crew />} />
        <Route path="/technology" element={<Technology />} />
      </Routes>
    </BrowserRouter>
  </>,
);
