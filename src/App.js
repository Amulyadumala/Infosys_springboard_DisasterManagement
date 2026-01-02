import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Admin from "./pages/Admin";
import Responder from "./pages/Responder";
import Citizen from "./pages/Citizen";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/responder" element={<Responder />} />
        <Route path="/citizen" element={<Citizen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


