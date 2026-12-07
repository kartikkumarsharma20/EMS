import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import {useNavigate,useParams} from 'react-router-dom'
const EditEmp = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [age, setAge] = useState('');
  const [salary, setSalary] = useState('');
  const getData = async () => {
    try {
      const res = await fetch(`http://localhost:3000/api/v1/emp/${id}`);
      const employee = await res.json();
      setName(employee.name);
      setEmail(employee.email);
      setContact(employee.contact);
      setAge(employee.age);
      setSalary(employee.salary);
    } catch (error) {
      console.error('Error fetching employee:', error);
    }
  };

  useEffect(() => {
    try{
      getData()
    }
    catch(error){
      console.error('Error fetching employee:', error);
    }
  }, []);

  let edithandler = async(e)=>{
    e.preventDefault()
    let payload= {name,email,contact,age,salary}
    await axios.put(`http://localhost:3000/api/v1/emp/${id}`,payload)
    navigate('/employees')
  }

  return (
    <div>
      <form action="" className="w-full max-w-md bg-white p-6 rounded-xl shadow-md border border-gray-100">
        <label htmlFor="" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' type="text" value={name}  onChange={(e)=>{setName(e.target.value)}}/>
        <br />
        <label htmlFor="" className="block text-sm font-medium text-gray-700 mt-3 mb-1">Email</label>
        <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' type="text"  value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
        <br />
        <label htmlFor="" className="block text-sm font-medium text-gray-700 mt-3 mb-1">Contact</label>
        <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' type="text"  value={contact} onChange={(e)=>{setContact(e.target.value)}}/>
        <br />
        <label htmlFor="" className="block text-sm font-medium text-gray-700 mt-3 mb-1">Age</label>
        <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' type="text"  value={age} onChange={(e)=>{setAge(e.target.value)}}/>
        <br />
        <label htmlFor="" className="block text-sm font-medium text-gray-700 mt-3 mb-1">Salary</label>
        <input className='w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20' type="text"  value={salary} onChange={(e)=>{setSalary(e.target.value)}}/>
        <br />
        <button onClick={edithandler} className='w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm transition-colors cursor-pointer'>Submit</button>
      </form>
    </div>
  )
}

export default EditEmp