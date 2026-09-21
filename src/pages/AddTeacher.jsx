import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddTeachers = ({ teachers, setTeachers }) => {
    const [teacherData, setTeacherData] = useState({
        name: '',
        specialization: '',
        teacherNumber: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setTeacherData({
            ...teacherData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newTeacher = {
            id: teachers.length
                ? Math.max(...teachers.map(t => t.id)) + 1
                : 1,
            ...teacherData
        };

        setTeachers([...teachers, newTeacher]);

        setTeacherData({ name: '', specialization: '' });
        navigate('/teachers');
    };

    return (
        <div>
            <h2>Add Teacher</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={teacherData.name}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label>Specialization:</label>
                    <input
                        type="text"
                        name="specialization"
                        value={teacherData.specialization}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">Add Teacher</button>
            </form>
        </div>
    );
};

export default AddTeachers;