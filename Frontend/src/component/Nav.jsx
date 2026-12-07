
import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Left Side: Logo & Main Links */}
          <div className="flex items-center space-x-8">

            <Link
              to="/"
              className="text-xl font-bold text-indigo-600 tracking-tight"
            >
              BMS
            </Link>

            <ul className="flex items-center space-x-6 text-sm font-medium text-gray-600">
              <li>
                <Link
                  to="/"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/add-book"
                  className="hover:text-indigo-600 transition-colors"
                >
                  Add Book
                </Link>
              </li>

              <li>
                <Link
                  to="/books"
                  className="hover:text-indigo-600 transition-colors"
                >
                  All Books
                </Link>
              </li>
            </ul>
          </div>

          {/* Right Side: Auth Links */}
          <ul className="flex items-center space-x-4 text-sm font-medium">
            <li>
              <Link
                to="/login"
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 transition-colors"
              >
                Login
              </Link>
            </li>

            <li>
              <Link
                to="/signup"
                className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-lg shadow-sm transition-colors"
              >
                Signup
              </Link>
            </li>
          </ul>

        </div>
      </div>
    </nav>
  );
};

export default Nav;
