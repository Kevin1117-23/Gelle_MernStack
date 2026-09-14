import {BrowserRouter, Routes, Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Students from "./pages/Students";
import StudentsDetails from "./pages/StudentsDetails";
import AddStudents from "./pages/AddStudent";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/students/" element={<Students/>} />
          <Route path="/students/:id" element={<StudentsDetails/>} />
          <Route path="/AddStudent" element={<AddStudents/>} />
        </Routes>
    </BrowserRouter>
  );
};


