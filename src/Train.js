// import { useEffect, useState } from "react";

// export function Train() {
//      const[train,settrain]=useState([])
//      const [showForm, setShowForm] = useState(false);
//      const [selectedTrain, setSelectedTrain] = useState(null);
//      const [formData, setFormData] = useState({
//      name: "",
//      adhar: "",
//      depDate: ""
//   });
//     useEffect(()=>{
//         fetch("http://localhost:8080/all")
//         .then(resp=>resp.json())
//         .then(t=>settrain(t))
//     },[])

//     const handleBookClick = (train) => {
//     setSelectedTrain(train);
//     setShowForm(true);
//     setFormData({
//       ...formData,
//       depDate: train.depDate
//     });
//   };
//    const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(`Thank you ${formData.name}, your booking for ${selectedTrain.trainName} is confirmed!`);
//     setShowForm(false);
//     setFormData({ name: "", adhar: "", depDate: "" });
//     setSelectedTrain(null);
//   };
   
//    const handleUpdate=(e)=>{
//         e.preventDefault();
//         alert("upadte")
//     }
//     const handleDelete=(e)=>{
//         e.preventDefault();
//         alert("Deleted")
//     }
   
        

//   return (
    
//       <div className="table">
//         <h1 className="Heading">---WELCOME TO INDIAN RAILWAYS---</h1>
//         <table >
//             <thead>
//                 <tr  >
//                     <th className="cname">Train ID</th>
//                     <th className="cname">Train Name</th>
//                     <th className="cname">Start Time</th>
//                     <th className="cname">Source</th>
//                     <th className="cname">Destination</th>
//                     <th className="cname">Action</th>
//                 </tr>
//             </thead>
//             <tbody>
//                 {
//                     train.map(t=>(
//                         <tr  className="card" key={t.trainId}>
//                         <td className="card-container">{t.trainId}</td>
//                         <td>{t.trainName}</td>
//                         <td>{t.startTime}</td>
//                         <td>{t.source}</td>
//                         <td>{t.destination}</td>
//                          <button className="tbutton" onClick={() => handleBookClick(t)}>Book</button>
//                          <button className="tbutton" onClick={()=>handleUpdate(t)}>Update</button>
//                          <button className="tbutton" onClick={()=>handleDelete(t)}>Delete</button>
                        
//                         </tr>
//                     )

//                     )
//                 }
//             </tbody>
//         </table>
//         {showForm && (
//         <form className="form" onSubmit={handleSubmit} style={{ marginTop: "20px", border: "1px solid #000", padding: "15px", width: "600px" }}>
//           <h3>Booking Train for {selectedTrain.trainName}</h3>
//           <div>
//             <label>Name : </label>
//             <input type="text" value={formData.name} placeholder="Enter Your name" onChange={(e) => setFormData({...formData, name: e.target.value})} required /><br /><br />
//           </div>
//           <div>
//             <label>Adhar Number : </label>
//             <input type="text" value={formData.adhar} placeholder="Enter your Adhar" onChange={(e) => setFormData({...formData, adhar: e.target.value})} required /><br /><br />
//           </div>
//           <div>
//             <label>Depart Date : </label>
//             <input type="text" value={formData.depDate} placeholder="Enter Departure Date" onChange={(e) => setFormData({...formData, depDate: e.target.value})} required /><br /><br />
//           </div>
//           <div style={{ marginTop: "10px" }}>
//             <input type="submit" value="Submit Here" />
//           </div>
//         </form>
//       )}
//     </div>
//   );
// }


import { useEffect, useState } from "react";

export function Train() {
  const [train, setTrain] = useState([]);
  const [showBookForm, setShowBookForm] = useState(false);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [name, setName] = useState("");
  const [adhar, setAdhar] = useState("");
  const [departDate, setDepartDate] = useState("");

  const [editTrain, setEditTrain] = useState(null);
  const [editData, setEditData] = useState({
    trainName: "",
    startTime: "",
    source: "",
    destination: ""
  });

  useEffect(() => {
    fetch("http://localhost:8080/all")
      .then((resp) => resp.json())
      .then((data) => setTrain(data));
  }, []);

  const handleBookClick = (trainItem) => {
    setSelectedTrain(trainItem);
    setShowBookForm(true);
    setName("");
    setAdhar("");
    setDepartDate("");
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${name}, your booking for ${selectedTrain.trainName} is confirmed!`);
    setShowBookForm(false);
    setSelectedTrain(null);
  };

  const handleDelete = (t) => {
    const confirmDelete = window.confirm(`Delete Train ID ${t.trainId}?`);
    if (confirmDelete) {
      fetch(`http://localhost:8080/delete/${t.trainId}`, {
        method: "DELETE"
      })
        .then((resp) => {
          if (resp.ok) {
            alert("Train deleted");
            setTrain(train.filter(item => item.trainId !== t.trainId));
          } else {
            alert("Delete failed");
          }
        })
        .catch(() => alert("Server error during delete"));
    }
  };

  const handleEditClick = (t) => {
    setEditTrain(t);
    setEditData({
      trainName: t.trainName,
      startTime: t.startTime,
      source: t.source,
      destination: t.destination
    });
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    fetch(`http://localhost:8080/update/${editTrain.trainId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ ...editData, trainId: editTrain.trainId })
    })
      .then((resp) => {
        if (resp.ok) {
          alert("Train updated");
          setTrain(train.map(t => t.trainId === editTrain.trainId ? { ...editTrain, ...editData } : t));
          setEditTrain(null);
        } else {
          alert("Update failed");
        }
      })
      .catch(() => alert("Error while updating"));
  };

  return (
    <div >
      <h1 className="Heading">---WELCOME TO INDIAN RAILWAYS---</h1>

      {/* Booking Form */}
      {showBookForm && selectedTrain && (
        <div className="bookingform">
          <h3>Booking Train for {selectedTrain.trainName}</h3>
          <form onSubmit={handleBookingSubmit}>
            <label>Name :</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Your name" /><br /><br />
            <label>Adhar Number :</label>
            <input type="text" value={adhar} onChange={(e) => setAdhar(e.target.value)} placeholder="Enter your Adhar" /><br /><br />
            <label>Depart Date :</label>
            <input type="date" value={departDate} onChange={(e) => setDepartDate(e.target.value)} /><br /><br />
            <button type="submit">Submit Booking</button>
          </form>
        </div>
      )}

    
      {editTrain && (
        <div className="upadate">
          <h3>Update Train ID {editTrain.trainId}</h3>
          <form onSubmit={handleEditSubmit}>
            <label>Train Name:</label>
            <input name="trainName" value={editData.trainName} onChange={handleEditChange} /><br /><br />
            <label>Start Time:</label>
            <input name="startTime" value={editData.startTime} onChange={handleEditChange} /><br /><br />
            <label>Source:</label>
            <input name="source" value={editData.source} onChange={handleEditChange} /><br /><br />
            <label>Destination:</label>
            <input name="destination" value={editData.destination} onChange={handleEditChange} /><br /><br />
            <button type="submit">Update Train</button>
          </form>
        </div>
      )}

    <div className="table">
      <table >
        <thead>
          <tr>
            <th className="cname" >Train ID</th>
            <th className="cname">Train Name</th>
            <th className="cname">Start Time</th>
            <th className="cname">Source</th>
            <th className="cname">Destination</th>
            <th className="cname">Actions</th>
          </tr>
        </thead>
        <tbody>
          {train.map(t => (
            <tr className="card" key={t.trainId}>
              <td className="id">{t.trainId}</td>
              <td>{t.trainName}</td>
              <td>{t.startTime}</td>
              <td>{t.source}</td>
              <td>{t.destination}</td>
              <td>
                <button className="tbutton" onClick={() => handleBookClick(t)}>Book</button>
                <button className="tbutton" onClick={() => handleEditClick(t)}>Update</button>
                <button className="tbutton" onClick={() => handleDelete(t)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}
