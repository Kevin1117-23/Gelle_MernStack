import {BrowserRouter, Routes, Route} from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentsDetails from "./pages/StudentsDetails";
import AddStudents from "./pages/AddStudent";
import Teacher from "./components/Teacher";
import AddTeachers from "./pages/AddTeacher";

export default function App() {
  const [teacherData, setTeacherData] = useState([]);

  return (
    <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/students/" element={<Students/>} />
          <Route path="/students/:id" element={<StudentsDetails/>} />
          <Route path="/AddStudent" element={<AddStudents/>} />
          <Route path="/AddTeacher" element={<AddTeachers teacherData={teacherData} setTeacherData={setTeacherData} />} />
          <Route path="/Teacher" element={<Teacher teacherData={teacherData} setTeacherData={setTeacherData}/>} />        
          </Routes>
    </BrowserRouter>
  );
};


