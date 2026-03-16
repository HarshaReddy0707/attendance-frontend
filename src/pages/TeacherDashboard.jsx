import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TeacherDashboard(){

  const [classId,setClassId] = useState("");
  const [sectionId,setSectionId] = useState("");

  const navigate = useNavigate();

  const loadStudents = () => {

    navigate("/attendance",{
      state:{sectionId}
    });

  };

  return(

    <div style={{padding:"40px"}}>

      <h2>Teacher Dashboard</h2>

      <input
        placeholder="Class Number"
        value={classId}
        onChange={(e)=>setClassId(e.target.value)}
      />

      <br/><br/>

      <input
        placeholder="Section Name"
        value={sectionId}
        onChange={(e)=>setSectionId(e.target.value)}
      />

      <br/><br/>

      <button onClick={loadStudents}>
        Load Students
      </button>

    </div>

  )

}

export default TeacherDashboard;