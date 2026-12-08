
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [email, setEmail] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [publishedYear, setPublishedYear] = useState("");

  // Get existing book data
  const getData = async () => {
    try {
      const res = await axios.get(
  `https://ems-i2xh.onrender.com/api/v1/book/${id}`
);

const book = res.data.data;

setTitle(book.title || "");
setAuthor(book.author || "");
setEmail(book.email || "");
setPrice(book.price ?? "");
setQuantity(book.quantity ?? 1);
setPublishedYear(book.publishedYear ?? "");
    } catch (error) {
      console.error("Error fetching book:", error);
    }
  };

  useEffect(() => {
    getData();
  }, [id]);

  // Update book data
  const editHandler = async (e) => {
    e.preventDefault();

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
        await axios.put(
  `https://ems-i2xh.onrender.com/api/v1/book/${id}`,
  payload
);

navigate("/books");
    } catch (error) {
      console.error("Error updating book:", error);
      alert(error.response?.data?.message || "Failed to update book");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">

      <form
        onSubmit={editHandler}
        className="w-full max-w-md bg-white p-6 rounded-xl shadow-md border border-gray-100"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Edit Book
        </h2>

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Book Title
        </label>
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">
          Author
        </label>
        <input
          type="text"
          required
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">
          Author Email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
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
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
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
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        <label className="block text-sm font-medium text-gray-700 mt-3 mb-1">
          Published Year
        </label>
        <input
          type="number"
          min="0"
          value={publishedYear}
          onChange={(e) => setPublishedYear(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />

        <button
          type="submit"
          className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          Update Book
        </button>
      </form>
    </div>
  );
};

export default EditBook;
