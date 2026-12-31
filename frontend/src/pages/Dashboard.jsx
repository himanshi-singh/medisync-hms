
import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>MediSync</h2>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      <div className="dashboard-content">
        <h1>
          Welcome, {user?.role === "admin"
            ? "Admin"
            : user?.role === "doctor"
            ? "Doctor"
            : "Patient"}!
        </h1>

        <p className="welcome-text">
          Hello, {user?.name}. Welcome to your dashboard.
        </p>

        <p className="role-text">
          Account Role: {user?.role}
        </p>

        {user?.role === "admin" && (
          <div className="dashboard-card">
            <h3>Admin Panel</h3>
            <p>Manage hospital appointments and operations.</p>
            <Link to="/admin-appointments">Manage Appointments →</Link>
          </div>
        )}

        {user?.role === "doctor" && (
          <div className="dashboard-card">
            <h3>Doctor Panel</h3>
            <p>View and manage your patient appointments.</p>
            <Link to="/doctor-appointments">View Patient Appointments →</Link>
          </div>
        )}

        {user?.role === "patient" && (
          <div className="dashboard-grid">
            <div className="dashboard-card">
              <h3>Find Doctors</h3>
              <p>Explore available doctors.</p>
              <Link to="/doctors">View Doctors →</Link>
            </div>

            <div className="dashboard-card">
              <h3>Book Appointment</h3>
              <p>Schedule an appointment with a doctor.</p>
              <Link to="/book-appointment">Book Now →</Link>
            </div>

            <div className="dashboard-card">
              <h3>My Appointments</h3>
              <p>Check your appointment history and status.</p>
              <Link to="/my-appointments">View Appointments →</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
