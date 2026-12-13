import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes,Navigate } from "react-router-dom";
import "./styles/main.css";
import AppLayout from "./layouts/AppLayout"
import {Home} from "./pages/main"
import { AuthProvider } from "./auth";
import SignInPage from "./pages/signin";
import SignUpPage from "./pages/signup";
import Dashboard from "./pages/dashboard.jsx";
import Terminal from "./components/Terminal.jsx";
import Resources from "./pages/resources.jsx";
import Files from "./pages/files.jsx";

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
                <Route path="dashboard" element={<Dashboard />}>
              <Route index element={<Navigate to="console" replace />} />
              <Route path="console" element={<Terminal />} /> 
              <Route path="resources" element={<Resources/>} />
              <Route path="files" element={<Files/>} />
            </Route>
            </Route>
        </Routes>  
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);