const express = require('express')
const router = express.Router()
const {createBook,getAllBooks,getBookById,updateBook,deleteBook} = require('../controller/bookController')

router.route('/book')
.get(getAllBooks)
.post(createBook)
router.route('/book/:id')
.get(getBookById)
.put(updateBook)
.delete(deleteBook)
module.exports = router
