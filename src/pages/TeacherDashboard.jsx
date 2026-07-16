import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api"; 

function TeacherDashboard() {
  const [sectionsList, setSectionsList] = useState([]);
  const [selectedSectionId, setSelectedSectionId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/teacher/sections-list")
      .then(res => setSectionsList(res.data))
      .catch(err => console.error("Error loading sections:", err));
  }, []);

  const loadStudents = () => {
    if (!selectedSectionId) {
      alert("Please select a Class & Section from the list");
      return;
    }
    navigate("/attendance", {
      state: { sectionId: parseInt(selectedSectionId) } 
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Teacher Dashboard</h2>

      {/* 🔹 Kotha Dropdown Menu */}
      <select 
        value={selectedSectionId} 
        onChange={(e) => setSelectedSectionId(e.target.value)}
        style={{ padding: "10px", width: "270px", fontSize: "16px", cursor: "pointer", marginBottom: "20px", borderRadius: "4px" }}
      >
        <option value="">-- Select Class & Section --</option>
        {sectionsList.map(sec => (
          <option key={sec.sectionId} value={sec.sectionId}>
            {sec.displayName}
          </option>
        ))}
      </select>
      
      <br />
      <button 
        onClick={loadStudents} 
        style={{ padding: "10px 20px", backgroundColor: "#2196F3", color: "white", border: "none", cursor: "pointer", borderRadius: "5px", fontSize: "16px" }}
      >
        Load Students
      </button>
    </div>
  );
}

export default TeacherDashboard;