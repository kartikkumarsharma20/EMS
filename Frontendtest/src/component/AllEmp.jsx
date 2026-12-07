import React, { useState, useEffect } from "react";
import axios from "axios";
import {useParams} from 'react-router-dom'
import { Link } from "react-router-dom";
const AllEmp = () => {
  const [employees, setEmployees] = useState([]);
let {id} = useParams()
  const getData = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/v1/emp");
      const result = await res.json();
      setEmployees(result.data || []);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  let deleteHandler = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/v1/emp/${id}`);
      getData(); // Refresh the employee list
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Employee Directory
        </h1>

        {/* 3-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((ele) => (
            <div
              key={ele._id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 overflow-hidden flex flex-col justify-between"
            >
              {/* Card Header */}
              <div className="bg-indigo-600 px-6 py-4">
                <h2 className="text-xl font-semibold text-white truncate">
                  {ele.name}
                </h2>
                <p className="text-indigo-200 text-sm truncate">{ele.email}</p>
              </div>

              {/* Card Body (Details) */}
              <div className="p-6 space-y-3 text-gray-700">
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="font-medium text-gray-500">Contact:</span>
                  <span className="font-semibold">{ele.contact}</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="font-medium text-gray-500">Age:</span>
                  <span className="font-semibold">{ele.age} yrs</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-gray-500">Salary:</span>
                  <span className="font-semibold text-green-600">
                    ${ele.salary}
                  </span>
                </div>
              </div>

              {/* Card Footer (Action Buttons) */}
              <div className="bg-gray-50 px-6 py-4 flex gap-3 border-t border-gray-200">
                <button className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 cursor-pointer">
                 <Link to={`/edit/${ele._id}`}>Edit</Link>
                </button>
                <button className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 cursor-pointer"
                  onClick={() => {deleteHandler(ele._id)}}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllEmp;
