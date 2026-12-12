import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./styles/main.css";
import AppLayout from "./layouts/AppLayout"
import {Home} from "./pages/main"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
        <Routes>
            <Route element={<AppLayout/>}>
                <Route path="/" element={<Home/>}/>
                <Route />
            </Route>    
        </Routes>  
    </BrowserRouter>
  </StrictMode>
);