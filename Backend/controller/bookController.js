const book = require("../modal/bookModal");

const createBook = async (req, res) => {
  try {
    let data = await book.create(req.body);
    res.status(201).json({
      success: true,
      message: "book created successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      err: err.message,
    });
  }
};
const getAllBooks = async (req, res) => {
  try {
    let data = await book.find();
    res.status(200).json({
      success: true,
      message: "book fetched successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      err: err.message,
    });
  }
};
const getBookById = async (req, res) => {
  try {
    let data = await book.findById(req.params.id);
    res.status(200).json({
      success: true,
      message: "book fetched successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      err: err.message,
    });
  }
};
const updateBook = async (req, res) => {
  try {
    let data = await book.findByIdAndUpdate(req.params.id,req.body);
    res.status(200).json({
      success: true,
      message: "book updated successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      err: err.message,
    });
  }
};
const deleteBook = async (req, res) => {
  try {
    let data = await book.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: "book deleted successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      err: err.message,
    });
  }
};
module.exports = { createBook, getAllBooks, getBookById, updateBook, deleteBook };
