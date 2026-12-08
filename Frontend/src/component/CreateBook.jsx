
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateBook = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [email, setEmail] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [publishedYear, setPublishedYear] = useState("");

  const navigate = useNavigate();

  const postData = async () => {
    const payload = {
      title,
      author,
      email,
      price: Number(price),
      quantity: Number(quantity),
      publishedYear: publishedYear
        ? Number(publishedYear)
        : undefined,
    };

    try {
      const res = await axios.post(
        "https://ems-i2xh.onrender.com/api/v1/book",
        payload
      );

      console.log(res.data.data);
      alert("Book added successfully!");

      navigate("/books");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to add book");
    }
  };

  const btnHandler = (e) => {
    e.preventDefault();
    postData();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">

      <form
        onSubmit={btnHandler}
        className="w-full max-w-md bg-white p-6 rounded-xl shadow-md border border-gray-100"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add New Book
        </h2>

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Book Title
        </label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter book title"
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />

        <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">
          Author
        </label>
        <input
          type="text"
          required
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Enter author name"
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />

        <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">
          Author Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter author email"
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />

        <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">
          Price (₹)
        </label>
        <input
          type="number"
          required
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter book price"
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />

        <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">
          Quantity
        </label>
        <input
          type="number"
          required
          min="0"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />

        <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">
          Published Year
        </label>
        <input
          type="number"
          min="0"
          value={publishedYear}
          onChange={(e) => setPublishedYear(e.target.value)}
          placeholder="Enter published year"
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        />

        <button
          type="submit"
          className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          Add Book
        </button>

      </form>
    </div>
  );
};

export default CreateBook;
