import { useNavigate } from "react-router-dom";

function AdminDashboard(){

  const navigate = useNavigate();

  return(

    <div style={{padding:"40px"}}>

      <h2>Admin Dashboard</h2>

      <button onClick={()=>navigate("/add-student")}>
        Add Student
      </button>

      <br/><br/>

      <button onClick={()=>navigate("/add-teacher")}>
        Add Teacher
      </button>

    </div>

  )

}

export default AdminDashboard;