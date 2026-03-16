import { useState } from "react";
import API from "../services/api";

function AddStudent(){

  const [name,setName] = useState("");
  const [rollNumber,setRollNumber] = useState("");
  const [classId,setClassId] = useState("");
  const [sectionId,setSectionId] = useState("");

  const save = async () => {

    await API.post("/admin/student",{

      name,
      rollNumber,
      classId,
      sectionId

    });

    alert("Student Added");

  };

  return(

    <div style={{padding:"40px"}}>

      <h2>Add Student</h2>

      <input placeholder="Name" onChange={(e)=>setName(e.target.value)}/>
      <br/><br/>

      <input placeholder="Roll Number" onChange={(e)=>setRollNumber(e.target.value)}/>
      <br/><br/>

      <input placeholder="Class Id" onChange={(e)=>setClassId(e.target.value)}/>
      <br/><br/>

      <input placeholder="Section Id" onChange={(e)=>setSectionId(e.target.value)}/>
      <br/><br/>

      <button onClick={save}>
        Save
      </button>

    </div>

  )

}

export default AddStudent;