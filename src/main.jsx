import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./styles/main.css";
import AppLayout from "./layouts/AppLayout"
import {Home} from "./pages/main"
import { AuthProvider } from "./auth";
import SignInPage from "./pages/signin";
import SignUpPage from "./pages/signup";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
            <Route element={<AppLayout/>}>
                <Route path="/" element={<Home/>}/>
            </Route>    
            <Route element={<AppLayout bare/>}>
                <Route path="/signin" element={<SignInPage/>}/>
                <Route path="/signup" element={<SignUpPage/>}/>
            </Route>
        </Routes>  
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);