import { useEffect, useState } from "react";

export function Train() {
     const[train,settrain]=useState([])
     const [showForm, setShowForm] = useState(false);
     const [selectedTrain, setSelectedTrain] = useState(null);
     const [formData, setFormData] = useState({
     name: "",
     adhar: "",
     depDate: ""
  });
    useEffect(()=>{
        fetch("http://localhost:8080/all")
        .then(resp=>resp.json())
        .then(t=>settrain(t))
    },[])

    const handleBookClick = (train) => {
    setSelectedTrain(train);
    setShowForm(true);
    setFormData({
      ...formData,
      depDate: train.depDate
    });
  };
   const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}, your booking for ${selectedTrain.trainName} is confirmed!`);
    setShowForm(false);
    setFormData({ name: "", adhar: "", depDate: "" });
    setSelectedTrain(null);
  };
   
   
        

  return (
    
      <div className="table">
        <h1>WELCOME TO INDIAN RAILWAYS</h1>
        <table >
            <thead>
                <tr  >
                    <th className="cname">Train ID</th>
                    <th className="cname">Train Name</th>
                    <th className="cname">Depart Date</th>
                    <th className="cname">Source</th>
                    <th className="cname">Destination</th>
                    <th className="cname">Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    train.map(t=>(
                        <tr  className="card" key={t.trainId}>
                        <td className="card-container">{t.trainId}</td>
                        <td>{t.trainName}</td>
                        <td>{t.depDate}</td>
                        <td>{t.source}</td>
                        <td>{t.destination}</td>
                         <button className="tbutton" onClick={() => handleBookClick(t)}>Book</button>
                        
                        </tr>
                    )

                    )
                }
            </tbody>
        </table>
        {showForm && (
        <form className="form" onSubmit={handleSubmit} style={{ marginTop: "20px", border: "1px solid #000", padding: "15px", width: "300px" }}>
          <h3>Booking Form for {selectedTrain.trainName}</h3>
          <div>
            <label>Name:</label><br />
            <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          </div>
          <div>
            <label>Adhar Number:</label><br />
            <input type="text" value={formData.adhar} onChange={(e) => setFormData({...formData, adhar: e.target.value})} required />
          </div>
          <div>
            <label>Depart Date:</label><br />
            <input type="text" value={formData.depDate} onChange={(e) => setFormData({...formData, depDate: e.target.value})} required />
          </div>
          <div style={{ marginTop: "10px" }}>
            <input type="submit" value="Submit" />
          </div>
        </form>
      )}
    </div>
  );
}