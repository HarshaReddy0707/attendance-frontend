import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login(){

  const [mobile,setMobile] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const login = async () => {

    try{

      const res = await API.post("/auth/login",{
        mobile,
        password
      });

      const token = res.data.token;
      const role = res.data.role;

      localStorage.setItem("token",token);
      localStorage.setItem("role",role);

      if(role === "ROLE_ADMIN"){
        navigate("/admin");
      }else{
        navigate("/teacher");
      }

    }catch(err){
      alert("Invalid Login");
    }

  }

  return(

    <div style={{padding:"40px"}}>

      <h2>Login</h2>

      <input
        placeholder="Mobile"
        value={mobile}
        onChange={(e)=>setMobile(e.target.value)}
      />

      <br/><br/>

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <br/><br/>

      <button onClick={login}>Login</button>

    </div>

  )

}

export default Login;