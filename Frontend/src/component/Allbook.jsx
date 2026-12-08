
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const AllBook = () => {
  const [books, setBooks] = useState([]);

  const getData = async () => {
    try {
      const res = await axios.get(
  "https://ems-i2xh.onrender.com/api/v1/book"
);

setBooks(res.data.data || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const deleteHandler = async (id) => {
    try {
      await axios.delete(
  `https://ems-i2xh.onrender.com/api/v1/book/${id}`
);

getData();
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          All Books
        </h1>

        {/* Add Book Button */}
        <div className="mb-6 text-right">
          <Link
            to="/add-book"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg"
          >
            + Add New Book
          </Link>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {books.length === 0 ? (
            <p className="text-gray-500 col-span-full text-center">
              No books available.
            </p>
          ) : (
            books.map((ele) => (
              <div
                key={ele._id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 overflow-hidden flex flex-col justify-between"
              >

                {/* Card Header */}
                <div className="bg-indigo-600 px-6 py-4">
                  <h2 className="text-xl font-semibold text-white truncate">
                    {ele.title}
                  </h2>

                  <p className="text-indigo-200 text-sm truncate">
                    By {ele.author}
                  </p>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-3 text-gray-700">

                  

                 

                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="font-medium text-gray-500">
                      Price:
                    </span>
                    <span className="font-semibold text-green-600">
                      ₹{ele.price}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="font-medium text-gray-500">
                      Quantity:
                    </span>
                    <span className="font-semibold">
                      {ele.quantity}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-medium text-gray-500">
                      Published Year:
                    </span>
                    <span className="font-semibold">
                      {ele.publishedYear || "N/A"}
                    </span>
                  </div>

                  <div className="border-t border-gray-100 pt-2">
                    <p className="text-sm text-gray-500">
                      Author Email: {ele.email}
                    </p>
                  </div>

                </div>

                {/* Card Footer */}
                <div className="bg-gray-50 px-6 py-4 flex gap-3 border-t border-gray-200">

                  <Link
                    to={`/edit-book/${ele._id}`}
                    className="flex-1 text-center bg-amber-500 hover:bg-amber-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    Edit
                  </Link>

                  <button
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors cursor-pointer"
                    onClick={() => deleteHandler(ele._id)}
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
};

export default AllBook;
