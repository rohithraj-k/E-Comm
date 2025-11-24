import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./Components/LandingPage";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Profile from "./Components/Profile";
import Cart from "./Components/Cart"

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Show Register Page by default */}
        <Route path="/" element={<Register />} />

        {/* After register, navigate to landing page */}
        <Route path="/LandingPage" element={<LandingPage />} />

        {/* Other routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
