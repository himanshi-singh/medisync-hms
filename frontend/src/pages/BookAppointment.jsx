
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");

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

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      await API.post("/appointments", {
        doctorId,
        date,
      });

      alert("Appointment booked successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Book an Appointment</h1>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>

      <div className="booking-card">
        <p>Select a doctor and choose your preferred appointment date.</p>

        <form onSubmit={handleBooking}>
          <label>Select Doctor</label>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            required
          >
            <option value="">Select Doctor</option>

            {doctors.map((doctor) => (
              <option key={doctor._id} value={doctor._id}>
                {doctor.user?.name} - {doctor.specialization}
              </option>
            ))}
          </select>

          <label>Appointment Date & Time</label>
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <button type="submit">Book Appointment</button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;
