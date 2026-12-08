
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const bookImages = [
  "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
  "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600",
];

const Home = () => {
  const [totalBooks, setTotalBooks] = useState(0);
  const [recentBooks, setRecentBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get(
          "https://ems-i2xh.onrender.com/api/v1/book"
        );

        const bookList = res.data.data || [];

        setIsConnected(true);
        setTotalBooks(bookList.length);

        setRecentBooks(
          [...bookList]
            .sort(
              (a, b) =>
                new Date(b.createdAt || 0) -
                new Date(a.createdAt || 0)
            )
            .slice(0, 3)
        );
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setIsConnected(false);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-violet-900 text-white">

        <div className="absolute -top-32 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">

          {/* Hero Text */}
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm text-indigo-200 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Your Personal Digital Library
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Every Book Has
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300">
                A Story.
              </span>
              Manage Yours.
            </h1>

            <p className="text-slate-300 text-lg mt-6 max-w-xl leading-relaxed">
              Organize your reading world in one place.
              Discover your collection, manage book records,
              and keep every story within reach.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                to="/books"
                className="bg-white text-indigo-950 px-7 py-3.5 rounded-xl font-bold hover:bg-indigo-100 transition shadow-lg"
              >
                Explore Library →
              </Link>

              <Link
                to="/add-book"
                className="bg-indigo-500/30 border border-indigo-300/40 px-7 py-3.5 rounded-xl font-semibold hover:bg-indigo-500/50 transition"
              >
                + Add New Book
              </Link>

            </div>

            {/* Stats */}
            <div className="flex gap-10 mt-12">
              <div>
                <p className="text-3xl font-bold">
                  {loading ? "..." : totalBooks}
                </p>
                <p className="text-sm text-slate-400 mt-1">
                  Total Books
                </p>
              </div>

              <div>
                <p className="text-3xl font-bold">24/7</p>
                <p className="text-sm text-slate-400 mt-1">
                  Library Access
                </p>
              </div>
            </div>
          </div>

          {/* Hero Images */}
          <div className="relative flex justify-center items-center min-h-[350px]">

            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-violet-500/20 rounded-full blur-2xl"></div>

            <div className="relative w-full max-w-md">

              <img
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000"
                alt="Beautiful library"
                className="w-full h-80 md:h-[420px] object-cover rounded-3xl shadow-2xl border border-white/20"
              />

              <div className="absolute -bottom-5 -left-5 bg-white text-slate-900 p-4 rounded-2xl shadow-xl">
                <p className="text-xs text-slate-500">Your collection</p>
                <p className="text-2xl font-extrabold">
                  {loading ? "..." : totalBooks} Books
                </p>
                <p className="text-xs text-green-600 font-medium">
                  Manage your library
                </p>
              </div>

              <div className="absolute top-6 -right-4 bg-white/95 text-slate-900 p-3 rounded-xl shadow-xl">
                <span className="text-2xl">📚</span>
                <p className="text-xs font-bold mt-1">
                  Read. Organize. Grow.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-14 space-y-16">

        {/* Quick Actions */}
        <section>
          <div className="mb-7">
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest">
              Dashboard
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Your Library, Your Way
            </h2>
            <p className="text-slate-500 mt-2">
              Everything you need to manage your book collection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Collection Card */}
            <Link
              to="/books"
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=700"
                  alt="Books collection"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900">
                  Book Collection
                </h3>
                <p className="text-slate-500 text-sm mt-2">
                  Browse, edit, and manage all your existing books.
                </p>
                <p className="text-indigo-600 font-semibold text-sm mt-4">
                  Explore Books →
                </p>
              </div>
            </Link>

            {/* Add Book Card */}
            <Link
              to="/add-book"
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >
              <div className="h-40 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700"
                  alt="Writing and adding a book"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900">
                  Add New Book
                </h3>
                <p className="text-slate-500 text-sm mt-2">
                  Add a new title, author, price, and quantity.
                </p>
                <p className="text-green-600 font-semibold text-sm mt-4">
                  Create Book +
                </p>
              </div>
            </Link>

            {/* System Status */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-indigo-700 to-violet-900 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-6xl">⚡</span>
                  <p className="text-white font-bold mt-2">
                    System Monitor
                  </p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900">
                  Backend Status
                </h3>

                <div className="flex items-center gap-2 mt-3">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      isConnected ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></span>

                  <span
                    className={`font-semibold text-sm ${
                      isConnected ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {loading
                      ? "Checking connection..."
                      : isConnected
                      ? "Connected"
                      : "Disconnected"}
                  </span>
                </div>

                <p className="text-slate-500 text-sm mt-3">
                  Live status based on the Book API response.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Recently Added Books */}
        <section>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest">
                Fresh Arrivals
              </p>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Recently Added Books
              </h2>
              <p className="text-slate-500 mt-2">
                Take a look at the latest additions to your library.
              </p>
            </div>

            <Link
              to="/books"
              className="text-indigo-600 font-bold hover:text-indigo-800 transition"
            >
              View All Books →
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12 text-slate-500">
              Loading your library...
            </div>
          ) : recentBooks.length === 0 ? (

            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <div className="text-6xl mb-4">📖</div>
              <h3 className="text-xl font-bold text-slate-800">
                Your library is waiting!
              </h3>
              <p className="text-slate-500 mt-2 mb-6">
                Start building your collection by adding your first book.
              </p>

              <Link
                to="/add-book"
                className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
              >
                + Add Your First Book
              </Link>
            </div>

          ) : (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

              {recentBooks.map((book, index) => (
                <div
                  key={book._id}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >

                  <div className="relative h-56 overflow-hidden bg-slate-100">
                    <img
                      src={bookImages[index % bookImages.length]}
                      alt={book.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    <span className="absolute top-4 left-4 bg-white/90 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-full">
                      NEW ARRIVAL
                    </span>
                  </div>

                  <div className="p-6">

                    <h3 className="text-xl font-bold text-slate-900 truncate">
                      {book.title}
                    </h3>

                    <p className="text-slate-500 text-sm mt-1">
                      By {book.author}
                    </p>

                    <div className="border-t border-slate-100 mt-5 pt-4 space-y-3 text-sm">

                      <div className="flex justify-between">
                        <span className="text-slate-500">Price</span>
                        <span className="font-bold text-green-600">
                          ₹{book.price}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-slate-500">Quantity</span>
                        <span className="font-semibold text-slate-800">
                          {book.quantity}
                        </span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-slate-500">Published Year</span>
                        <span className="font-semibold text-slate-800">
                          {book.publishedYear || "N/A"}
                        </span>
                      </div>

                    </div>

                  </div>
                </div>
              ))}

            </div>
          )}

        </section>

        {/* Bottom Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 to-violet-800 p-8 md:p-12 text-white">

          <div className="relative z-10 max-w-2xl">
            <p className="text-indigo-200 font-semibold uppercase tracking-widest text-sm">
              Keep Growing
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
              A New Book. A New Adventure.
            </h2>

            <p className="text-indigo-100 mt-4">
              Every addition makes your collection more valuable.
              Keep organizing and growing your digital library.
            </p>

            <Link
              to="/add-book"
              className="inline-block mt-7 bg-white text-indigo-700 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition"
            >
              Add Another Book →
            </Link>
          </div>

          <div className="absolute right-8 bottom-0 text-[150px] opacity-10">
            📚
          </div>

        </section>

      </main>
    </div>
  );
};

export default Home;
