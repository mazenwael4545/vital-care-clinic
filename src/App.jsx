import Home from "./pages/Public/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Doctors from "./pages/Public/Doctors";
import About from "./pages/Public/About";
import Contact from "./pages/Public/Contact";
import UserProfile from "./pages/User/UserProfile";
import AuthPage from "./pages/Public/AuthPage";
import UserBookings from "./pages/User/userBookings";
import MainLayout from "./layout/MainLayout";
import AuthLayout from "./layout/AuthLayout";
import Dashboard from "./pages/Admin/Dashboard";
import { DoctorsProvider } from "./context/DoctorsContext";
import DoctorDetails from "./pages/Public/DoctorDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLogin from "./components/AdminLogin";
import ProtectedAdmin from "./components/ProtectedAdmin";

const App = () => {
  return (
    <BrowserRouter>
      <DoctorsProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/doctors/:id" element={<DoctorDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/my-profile" element={<UserProfile />} />
              <Route path="/my-appointments" element={<UserBookings />} />
            </Route>
          </Route>

          <Route element={<AuthLayout />}>
            <Route path="/login" element={<AuthPage />} />
            <Route element={<ProtectedAdmin />}>
              <Route path="/admin" element={<Dashboard />} />
            </Route>
            <Route path="/admin/login" element={<AdminLogin />} />
          </Route>

          <Route path="*" element={<h1>not found</h1>} />
        </Routes>
      </DoctorsProvider>
    </BrowserRouter>
  );
};

export default App;
