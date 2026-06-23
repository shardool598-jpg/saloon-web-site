import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import SignupScreen from "../page/Signup";
import LoginScreen from "../page/LoginScreen";
import ProtectedRoute from "../page/ProtectedRoute.jsx";
import Hero from "../page/HERO.jsx";
import ServiceDetail from "../page/ServiceDetail.jsx";
import BookSlot from "../page/BookSlot.jsx";
import BookingConfirmed from "../page/BookingConfirmed.jsx";


function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignupScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          
          <Route
            path="/HERO"
            element={
              <ProtectedRoute>
                <Hero />
              </ProtectedRoute>
            }
          />
          <Route
            path="/service-detail"
            element={
              <ProtectedRoute>
                <ServiceDetail />
              </ProtectedRoute>
            }
          />
          <Route path="/book-slot" element={<BookSlot />} />
          <Route path="/BookingConfirmed" element={<BookingConfirmed />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
