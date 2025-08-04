import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function Train1() {
  const [train, setTrain] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/all")
      .then(resp => resp.json())
      .then(t => setTrain(t));
  }, []);

  const handleBookClick = (train) => {
    navigate(`/book/${train.trainId}`, { state: { train } }); // navigate and pass train data
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    alert("Update");
  };

  const handleDelete = (e) => {
    e.preventDefault();
    alert("Deleted");
  };

  return (
    <div className="table">
      <h1 className="Heading">---WELCOME TO INDIAN RAILWAYS---</h1>
      <table>
        <thead>
          <tr>
            <th className="cname">Train ID</th>
            <th className="cname">Train Name</th>
            <th className="cname">Start Time</th>
            <th className="cname">Source</th>
            <th className="cname">Destination</th>
            <th className="cname">Action</th>
          </tr>
        </thead>
        <tbody>
          {train.map(t => (
            <tr className="card" key={t.trainId}>
              <td>{t.trainId}</td>
              <td>{t.trainName}</td>
              <td>{t.startTime}</td>
              <td>{t.source}</td>
              <td>{t.destination}</td>
              <td>
                <button className="tbutton" onClick={() => handleBookClick(t)}>Book</button>
                <button className="tbutton" onClick={handleUpdate}>Update</button>
                <button className="tbutton" onClick={handleDelete}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
