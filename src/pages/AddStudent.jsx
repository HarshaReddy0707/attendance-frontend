import { useState, useEffect } from "react";
import API from "../services/api";

function AddStudent() {
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  
  // Backend nunchi data thechukovadaniki states
  const [sectionsList, setSectionsList] = useState([]);
  const [selectedOption, setSelectedOption] = useState(""); 

  useEffect(() => {
    // Page open avvagane dropdown lo data nimpudam
    API.get("/admin/sections-list")
      .then(res => setSectionsList(res.data))
      .catch(err => console.error("Error loading sections:", err));
  }, []);

  const save = async () => {
    if (!selectedOption) {
      alert("Please select a Class & Section");
      return;
    }
    
    // Background lo IDs theeskuntunnam
    const selectedIds = JSON.parse(selectedOption);

    try {
      await API.post("/admin/student", {
        name,
        rollNumber: parseInt(rollNumber),
        classId: selectedIds.classId,
        sectionId: selectedIds.sectionId
      });
      alert("Student Added Successfully!");
      
      // Form fields ni clear chesthunnam
      setName(""); setRollNumber(""); setSelectedOption("");
      
    } catch (error) {
      // 🔹 Roll Number already exist ayithe, backend nunchi vache error message display avthundi
      if (error.response && error.response.data) {
         alert(error.response.data); 
      } else {
         alert("Error adding student. Please try again.");
      }
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Add New Student</h2>

      <input 
        placeholder="Student Name" 
        value={name} 
        onChange={(e)=>setName(e.target.value)} 
        style={{padding: "10px", width: "250px", marginBottom: "15px", borderRadius: "4px", border: "1px solid #ccc"}}
      /><br/>
      
      <input 
        placeholder="Roll Number" 
        type="number" 
        value={rollNumber} 
        onChange={(e)=>setRollNumber(e.target.value)} 
        style={{padding: "10px", width: "250px", marginBottom: "15px", borderRadius: "4px", border: "1px solid #ccc"}}
      /><br/>

      {/* 🔹 Dropdown Menu */}
      <select 
        value={selectedOption} 
        onChange={(e) => setSelectedOption(e.target.value)}
        style={{ padding: "10px", width: "270px", fontSize: "16px", cursor: "pointer", marginBottom: "20px", borderRadius: "4px" }}
      >
        <option value="">-- Select Class & Section --</option>
        {sectionsList.map(sec => (
          <option key={sec.sectionId} value={JSON.stringify({ classId: sec.classId, sectionId: sec.sectionId })}>
            {sec.displayName}
          </option>
        ))}
      </select>
      <br/>

      <button 
        onClick={save} 
        style={{padding: "10px 20px", backgroundColor: "#4CAF50", color: "white", border: "none", cursor: "pointer", borderRadius: "5px", fontSize: "16px"}}
      >
        Save Student
      </button>
    </div>
  )
}

export default AddStudent;