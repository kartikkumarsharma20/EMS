import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/v1/emp");
        const empList = res.data.data || [];
        setTotalEmployees(empList.length);
        // Grab the 3 most recently added employees
        setRecentEmployees(empList.slice(-3).reverse());
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Banner */}
      <div className="bg-indigo-600 text-white py-16 px-8 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Employee Management System
            </h1>
            <p className="text-indigo-100 text-lg">
              Streamline your workforce operations. View your directory, add new
              team members, and update employee records all in one place.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/employees"
                className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg shadow hover:bg-indigo-50 transition-colors"
              >
                View Directory
              </Link>
              <Link
                to="/add-employee"
                className="bg-indigo-500 text-white border border-indigo-400 font-semibold px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                + Add New Employee
              </Link>
            </div>
          </div>

          {/* Quick Stat Card */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center min-w-[240px]">
            <p className="text-indigo-200 text-sm font-medium uppercase tracking-wider">
              Total Workforce
            </p>
            <p className="text-5xl font-extrabold mt-2">
              {loading ? "..." : totalEmployees}
            </p>
            <p className="text-indigo-200 text-sm mt-2">Active Employees</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-12 space-y-12">
        {/* Quick Actions Grid */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/employees"
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-indigo-300 transition-all group"
            >
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-xl font-bold mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                👥
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Employee Directory
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Browse, search, edit, or remove existing employee profiles.
              </p>
            </Link>

            <Link
              to="/add-employee"
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-indigo-300 transition-all group"
            >
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center text-xl font-bold mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
                ➕
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                Onboard Employee
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Register a new hire and add their contact details to the system.
              </p>
            </Link>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center text-xl font-bold mb-4">
                ⚡
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                System Status
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Backend API is{" "}
                <span className="text-green-600 font-semibold">Connected</span>{" "}
                and syncing with your database.
              </p>
            </div>
          </div>
        </section>

        {/* Recently Added Employees Preview */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Recently Added Employees
            </h2>
            <Link
              to="/employees"
              className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
            >
              View All →
            </Link>
          </div>

          {loading ? (
            <p className="text-gray-500">Loading recent employees...</p>
          ) : recentEmployees.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center border border-gray-200">
              <p className="text-gray-500 mb-4">
                No employees in the system yet.
              </p>
              <Link
                to="/add-employee"
                className="text-indigo-600 font-semibold hover:underline"
              >
                Add your first employee
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentEmployees.map((emp) => (
                <div
                  key={emp._id}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 truncate">
                      {emp.name}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">
                      {emp.email}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-sm">
                    <span className="text-gray-500">Contact:</span>
                    <span className="font-medium text-gray-800">
                      {emp.contact}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;