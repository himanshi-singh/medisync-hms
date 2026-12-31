import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import AdminAppointments from "./pages/AdminAppointments";
import DoctorAppointments from "./pages/DoctorAppointments";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={token ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route
  path="/doctors"
  element={token ? <Doctors /> : <Navigate to="/" />}
/>

        <Route
  path="/book-appointment"
  element={token ? <BookAppointment /> : <Navigate to="/" />}
/>
    <Route
  path="/my-appointments"
  element={token ? <MyAppointments /> : <Navigate to="/" />}
/>
<Route
  path="/admin-appointments"
  element={token ? <AdminAppointments /> : <Navigate to="/" />}
/>

<Route
  path="/doctor-appointments"
  element={token ? <DoctorAppointments /> : <Navigate to="/" />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;