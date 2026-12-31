
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await API.get("/doctors");
        setDoctors(response.data);
      } catch (error) {
        alert("Could not fetch doctors");
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Our Doctors</h1>
          <p>Find the right specialist for your healthcare needs.</p>
        </div>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>

      <div className="doctor-grid">
        {doctors.map((doctor) => (
          <div className="doctor-card" key={doctor._id}>
            <h3>Dr. {doctor.user?.name}</h3>
            <p>
              <strong>Specialization:</strong> {doctor.specialization}
            </p>
            <p>
              <strong>Experience:</strong> {doctor.experience} years
            </p>
            <p>
              <strong>Consultation Fees:</strong> ₹{doctor.fees}
            </p>
            <Link to="/book-appointment">Book Appointment →</Link>
          </div>
        ))}
      </div>

      {doctors.length === 0 && (
        <p>No doctors available currently.</p>
      )}
    </div>
  );
}

export default Doctors;
