import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function AttendancePage(){

  const location = useLocation();
  const sectionId = location.state?.sectionId;

  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [summary, setSummary] = useState(null);
  
  // 🔹 Kotha state: Attendance already submit ayyinda leda ani track cheyyadaniki
  const [isSubmitted, setIsSubmitted] = useState(false); 

  useEffect(()=>{

    if(!sectionId) return;

    const today = new Date().toISOString().split("T")[0];

    // 1. Students list thechukundam
    API.get(`/teacher/students?sectionId=${sectionId}`)
      .then(res => setStudents(res.data));

    // 2. Eroju attendance already vesi unte thechukundam
    API.get(`/teacher/attendance?sectionId=${sectionId}&date=${today}`)
      .then(res => {
         const existingData = res.data;
         // Okavela database lo data unte, UI ni lock chesi records display cheddam
         if(Object.keys(existingData).length > 0) {
             setAttendance(existingData);
             setIsSubmitted(true); 
         }
      })
      .catch(err => console.log("Error fetching attendance record", err));

  },[sectionId]);


  const markPresent = (id) => {
    if(isSubmitted) return; // Lock ayyi unte click pani cheyadu
    setAttendance({
      ...attendance,
      [id]: "P"
    });
  };

  const markAbsent = (id) => {
    if(isSubmitted) return; // Lock ayyi unte click pani cheyadu
    setAttendance({
      ...attendance,
      [id]: "A"
    });
  };


  const submit = async () => {

    const today = new Date().toISOString().split("T")[0];
    const attendanceList = students.map(s => ({
      studentId:s.id,
      status:attendance[s.id] || "P"
    }));

    const res = await API.post("/teacher/attendance",{
      sectionId,
      date: today,
      attendanceList
    });

    setSummary(res.data);
    setIsSubmitted(true); // Submit kottagane malli UI lock aipovali
  };

  return(

    <div style={{padding:"40px"}}>

      <h2>Attendance</h2>

      {/* 🔹 Lock ayyappudu chupinche Edit Message & Button */}
      {isSubmitted && (
         <div style={{marginBottom: "20px", padding: "15px", backgroundColor: "#e8f5e9", borderRadius: "5px", border: "1px solid #c8e6c9"}}>
            <span style={{color: "#2e7d32", fontWeight: "bold"}}>✅ Attendance Submitted for Today. </span>
            <button
               onClick={() => setIsSubmitted(false)}
               style={{
                  marginLeft: "15px", 
                  padding: "8px 15px", 
                  cursor: "pointer", 
                  backgroundColor: "#ff9800", 
                  color: "white", 
                  border: "none", 
                  borderRadius: "4px",
                  fontWeight: "bold"
               }}
            >
               ✏️ Edit Attendance
            </button>
         </div>
      )}

      {students.map(s => (

        <div key={s.id} style={{marginBottom:"10px", display: "flex", alignItems: "center"}}>

          <span style={{width: "200px"}}>{s.rollNumber} - {s.name}</span>

          <button
            onClick={()=>markPresent(s.id)}
            disabled={isSubmitted} // Lock unte disable aipothundi
            style={{
              marginLeft:"20px",
              backgroundColor: attendance[s.id]==="P" ? "green" : "#ddd",
              color:"white",
              padding:"5px 10px",
              border:"none",
              cursor: isSubmitted ? "not-allowed" : "pointer",
              opacity: isSubmitted && attendance[s.id]!=="P" ? 0.4 : 1
            }}
          >
            Present
          </button>

          <button
            onClick={()=>markAbsent(s.id)}
            disabled={isSubmitted} // Lock unte disable aipothundi
            style={{
              marginLeft:"10px",
              backgroundColor: attendance[s.id]==="A" ? "red" : "#ddd",
              color:"white",
              padding:"5px 10px",
              border:"none",
              cursor: isSubmitted ? "not-allowed" : "pointer",
              opacity: isSubmitted && attendance[s.id]!=="A" ? 0.4 : 1
            }}
          >
            Absent
          </button>

        </div>

      ))}

      <br/>

      {/* 🔹 Edit mode lo (unlock lo) unnappudu matrame Submit button kanipisthundi */}
      {!isSubmitted && (
          <button onClick={submit} style={{padding:"10px 20px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px"}}>
            Submit Attendance
          </button>
      )}

      {summary && (

        <div style={{marginTop:"20px", padding: "15px", backgroundColor: "#f5f5f5", borderRadius: "5px", width: "250px"}}>

          <h3>Summary</h3>
          <p><strong>Total Strength:</strong> {summary.totalStrength}</p>
          <p><strong>Present:</strong> {summary.totalPresent}</p>
          <p><strong>Absent:</strong> {summary.totalAbsent}</p>

        </div>

      )}

    </div>

  )

}

export default AttendancePage;