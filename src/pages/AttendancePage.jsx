import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function AttendancePage(){

  const location = useLocation();
  const sectionId = location.state?.sectionId;

  const [students,setStudents] = useState([]);
  const [attendance,setAttendance] = useState({});
  const [summary,setSummary] = useState(null);

  useEffect(()=>{

    if(!sectionId) return;

    API.get(`/teacher/students?sectionId=${sectionId}`)
      .then(res=>setStudents(res.data));

  },[sectionId]);


  const markPresent = (id) => {

    setAttendance({
      ...attendance,
      [id]: "P"
    });

  };

  const markAbsent = (id) => {

    setAttendance({
      ...attendance,
      [id]: "A"
    });

  };


  const submit = async () => {

    const attendanceList = students.map(s => ({
      studentId:s.id,
      status:attendance[s.id] || "P"
    }));

    const res = await API.post("/teacher/attendance",{

      sectionId,
      date:new Date().toISOString().split("T")[0],
      attendanceList

    });

    setSummary(res.data);

  };

  return(

    <div style={{padding:"40px"}}>

      <h2>Attendance</h2>

      {students.map(s => (

        <div key={s.id} style={{marginBottom:"10px"}}>

          {s.rollNumber} - {s.name}

          <button
            onClick={()=>markPresent(s.id)}
            style={{
              marginLeft:"20px",
              backgroundColor: attendance[s.id]==="P" ? "green" : "#ddd",
              color:"white",
              padding:"5px 10px",
              border:"none",
              cursor:"pointer"
            }}
          >
            Present
          </button>

          <button
            onClick={()=>markAbsent(s.id)}
            style={{
              marginLeft:"10px",
              backgroundColor: attendance[s.id]==="A" ? "red" : "#ddd",
              color:"white",
              padding:"5px 10px",
              border:"none",
              cursor:"pointer"
            }}
          >
            Absent
          </button>

        </div>

      ))}

      <br/>

      <button onClick={submit} style={{padding:"10px 20px"}}>
        Submit Attendance
      </button>

      {summary && (

        <div style={{marginTop:"20px"}}>

          <h3>Summary</h3>

          <p>Total Strength: {summary.totalStrength}</p>
          <p>Present: {summary.totalPresent}</p>
          <p>Absent: {summary.totalAbsent}</p>

        </div>

      )}

    </div>

  )

}

export default AttendancePage;