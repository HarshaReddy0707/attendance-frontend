import { useState } from "react";
import API from "../services/api";

function AddTeacher(){

  const [name,setName] = useState("");
  const [mobile,setMobile] = useState("");
  const [password,setPassword] = useState("");

  const save = async () => {

    const res = await API.post("/admin/teacher",{
      name,
      mobile,
      password
    });

    alert(res.data);

  };

  return(

    <div style={{padding:"40px"}}>

      <h2>Add Teacher</h2>

      <input placeholder="Teacher Name"
        onChange={(e)=>setName(e.target.value)}
      />

      <br/><br/>

      <input placeholder="Mobile"
        onChange={(e)=>setMobile(e.target.value)}
      />

      <br/><br/>

      <input placeholder="Password"
        type="password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <br/><br/>

      <button onClick={save}>
        Save
      </button>

    </div>

  )

}

export default AddTeacher;