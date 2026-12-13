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
import ResetPasswordPage from "./pages/resetpassword.jsx";
import Offer from "./pages/offer.jsx"
import TOS from "./pages/tos.jsx";
import PrivacyPolicy from "./pages/privacy.jsx";
import About from "./pages/about.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <Routes>
            <Route element={<AppLayout/>}>
                <Route path="/" element={<Home/>}/>
                <Route path="/offer" element={<Offer/>}/>
            </Route>    
            <Route element={<AppLayout bare/>}>
                <Route path="/signin" element={<SignInPage/>}/>
                <Route path="/signup" element={<SignUpPage/>}/>
                <Route path="/resetpassword" element={<ResetPasswordPage/>}/>
                <Route path="tos" element={<TOS />} />
                <Route path="about" element={<About />} />
                <Route path="privacypolicy" element={<PrivacyPolicy />} />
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