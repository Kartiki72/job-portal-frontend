import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const[course,setCourse] = useState("");
  const[students,setStudents] = useState([]);

  //Add student function
  function addStudent(e){
        e.preventDefault();
  
    if (name.trim()=== "" || email.trim()=== "" || course.trim()=== ""){
      alert("please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      email: email,
      course: course,
    };

    setStudents([...students, newStudent]);

    setName("");
    setEmail("");
    setCourse("");
  }

  //Delete student function
  function deleteStudent(id){
    const updatedStudents = students.filter(        
      (student) => student.id !== id);
      setStudents(updatedStudents);
    }

 return (
    <div className = "container">
      <h1>Student Management System</h1>

      <form onSubmit={addStudent}>
        
        <input
        type="text"
        placeholder="Enter Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}/>

        <input 
        type={"email"}
        placeholder="Enter Student Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}/>

        <input 
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}/>

        <button type="submit">Add Student</button>
        </form>
        <h2>Student List</h2>

         <div className="student-list">
            {students.map((student) => (
          <div className="student-card"key={student.id}>
            <h3>{student.name}</h3>
            <p>Email:{student.email}</p>
            <p>Course:{student.course}</p>

            <button
               type="button"
               onClick = {() => deleteStudent(student.id)}>
              Delete
            </button>
         </div>
       ))}
    </div>
 </div>
)}
export default App;
