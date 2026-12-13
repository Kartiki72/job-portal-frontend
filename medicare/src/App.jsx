import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [dosage, setDosage] = useState('')
  const [time, setTime] = useState('')
  const [medicines, setMedicines] = 
   useState(() => {
  const savedMedicines =
   localStorage.getItem('medicines')
  return savedMedicines ? JSON.parse(savedMedicines) : []
 })

  function addMedicine(e){
    e.preventDefault()

  if(!name || !dosage || !time){
    alert('Please fill all fields')
    return
  }

  const newMedicine = {
    id: Date.now(),
    name: name,
    dosage: dosage,
    time: time,
    status: 'Pending'
  }

  setMedicines([...medicines,newMedicine])

  setName('')
  setDosage('')
  setTime('')
  }

  function deleteMedicine(id) {
    setMedicines(medicines.filter((medicine) =>
    medicine.id !== id))
  }

  function markAsTaken(id) {
    setMedicines(medicines.map((medicine) =>
       medicine.id === id
        ? {...medicine, status:'Taken'} :medicine
      )
    )
  }
  useEffect(() => {
    localStorage.setItem('medicines',JSON.stringify(medicines))
  },[medicines])

  return (
  <div className="container">
    <h1>💊 MediCare</h1>
    <p>Medicine Schedule Management</p>

    <form className="medicine-form"
    onSubmit={addMedicine}>
      
      <h2>Add Medicine</h2>

      <input
        type="text"
        placeholder="Enter Medicine Name"
        value={name}
        onChange={(e) =>
      setName(e.target.value)}/>

      <input
         type="text"
         placeholder="Enter Dosage"
         value={dosage}
         onChange={(e) =>
      setDosage(e.target.value)}/>

      <input
        type="time"
        value={time}
        onChange={(e) =>
      setTime(e.target.value)}/>

      <button>Add Medicine</button>
    </form>

    <h2>Medicine List</h2>   

    <p>Total Medicines: {medicines.length}</p>

    <p>Pending Medicines: {medicines.filter((medicine) =>
       medicine.status === 'Pending').length}</p>

    <p>Taken Medicines: {medicines.filter((medicine) =>
       medicine.status === 'Taken').length}</p>

    {medicines.length === 0 && (
  <p>No medicines added yet!</p>
)}

   {medicines.map((medicine) => (
     <div className="medicine-card" 
  key={medicine.id}>
       <h3>{medicine.name}</h3>
       <p>Dosage: {medicine.dosage}</p>
       <p>Time: {medicine.time}</p>
       <p>Status: {medicine.status}</p>

        <button onClick={() =>
  markAsTaken(medicine.id)}>
        Mark as Taken
      </button>

      <button onClick={() =>
  deleteMedicine(medicine.id)}>
        Delete
      </button>
    </div>
  ))}
  </div>
  )
}
export default App
