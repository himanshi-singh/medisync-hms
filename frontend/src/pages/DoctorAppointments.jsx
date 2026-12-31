
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await API.get("/appointments/doctor");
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
        <h1>My Patient Appointments</h1>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>

      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <div className="appointment-list">
          {appointments.map((appointment) => (
            <div className="appointment-card" key={appointment._id}>
              <h3>Patient: {appointment.patient?.name}</h3>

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

export default DoctorAppointments;

