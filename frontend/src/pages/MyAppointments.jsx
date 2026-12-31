
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await API.get("/appointments/my");
        setAppointments(response.data);
      } catch (error) {
        alert("Could not fetch appointments");
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Appointments</h1>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>

      {appointments.length === 0 ? (
        <p>No appointments booked yet.</p>
      ) : (
        <div className="appointment-list">
          {appointments.map((appointment) => (
            <div className="appointment-card" key={appointment._id}>
              <h3>Dr. {appointment.doctor?.user?.name}</h3>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(appointment.date).toLocaleString()}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className={`status ${appointment.status}`}>
                  {appointment.status}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAppointments;
