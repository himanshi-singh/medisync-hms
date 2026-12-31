
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const response = await API.get("/appointments");
      setAppointments(response.data);
    } catch (error) {
      alert("Could not fetch appointments");
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/appointments/${id}/status`, { status });

      alert(`Appointment ${status}!`);
      fetchAppointments();
    } catch (error) {
      alert(error.response?.data?.message || "Could not update appointment");
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Manage Appointments</h1>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>

      {appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <div className="appointment-list">
          {appointments.map((appointment) => (
            <div className="appointment-card" key={appointment._id}>
              <h3>Patient: {appointment.patient?.name}</h3>

              <p>Doctor: {appointment.doctor?.user?.name}</p>

              <p>
                Date: {new Date(appointment.date).toLocaleString()}
              </p>

              <p>
                Status:{" "}
                <span className={`status ${appointment.status}`}>
                  {appointment.status}
                </span>
              </p>

              {appointment.status === "pending" && (
                <div className="action-buttons">
                  <button
                    className="approve-btn"
                    onClick={() => updateStatus(appointment._id, "approved")}
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => updateStatus(appointment._id, "rejected")}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminAppointments;
