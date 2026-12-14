const express = require('express');
const app = express();
 
const bookRoute = express.Router();
let Book = require('../model/Book');
 
// Get all Books
bookRoute.route('/').get((req, res) => {
    Book.find().then((response) => {
      res.status(200).json(response);
    })
    .catch((error) => {
      console.error(`Could not get books: ${error}`);
  })
});

// Add a book
bookRoute.route('/add-book').post((req, res, next) => {
  Book.create(req.body).then(() => {
    console.log('Book added successfully');
    res.status(200);
  })
  .catch((error) => {
    console.error(`Could not save book: ${error}`);
  });
});

  //Delete a book
  bookRoute.route('/delete-book/:id').delete((req, res) => {
    console.log(`Preparing to delete: ${req.params.id}`);
    Book.findByIdAndRemove(req.params.id).then(() => {
      console.log('Book deleted successfully');
      res.status(200);
    })
    .catch((error) => {
      console.error(`Could not delete book: ${error}`);
    })
  });

  //Update a book
  bookRoute.route('/update-book/:id').put((req, res) => {
    Book.findByIdAndUpdate(
      req.params.id, 
      { $set: req.body },
      { new: true }
    )
    .then((book) => {
      res.status(200).json(book);
    })
    .catch((error) => {
      console.error(`Could not update book: ${error}`);
    });
  });
  
module.exports = bookRoute;