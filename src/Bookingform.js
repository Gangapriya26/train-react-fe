import { useLocation } from "react-router-dom";
import { useState } from "react";

export function BookingForm() {
  const location = useLocation();
  const train = location.state?.train;

  const [formData, setFormData] = useState({
    name: "",
    adhar: "",
    depDate: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}, your booking for ${train.trainName} is confirmed!`);
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Booking for {train.trainName}</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label><br />
        <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required /><br />

        <label>Adhar Number:</label><br />
        <input type="text" value={formData.adhar} onChange={(e) => setFormData({...formData, adhar: e.target.value})} required /><br />

        <label>Departure Date:</label><br />
        <input type="text" value={formData.depDate} onChange={(e) => setFormData({...formData, depDate: e.target.value})} required /><br /><br />

        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}
