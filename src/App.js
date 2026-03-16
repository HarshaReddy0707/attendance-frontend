import { BrowserRouter,Routes,Route } from "react-router-dom";

import Login from "./pages/Login";
import TeacherDashboard from "./pages/TeacherDashboard";
import AttendancePage from "./pages/AttendancePage";
import AdminDashboard from "./pages/AdminDashboard";
import AddStudent from "./pages/AddStudent";
import AddTeacher from "./pages/AddTeacher";

function App(){

  return(

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login/>}/>
        <Route path="/teacher" element={<TeacherDashboard/>}/>
        <Route path="/attendance" element={<AttendancePage/>}/>

        <Route path="/admin" element={<AdminDashboard/>}/>
        <Route path="/add-student" element={<AddStudent/>}/>
        <Route path="/add-teacher" element={<AddTeacher/>}/>

      </Routes>

    </BrowserRouter>

  )

}

export default App;