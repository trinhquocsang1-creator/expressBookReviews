
const express = require('express');
const axios = require('axios');

const public_users = express.Router();

const API_URL = 'http://localhost:5000/api/books';

// Get all books
public_users.get('/', async (req, res) => {
  try {
    const response = await axios.get(API_URL);
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve books' });
  }
});

// Get book by ISBN (book ID in this dataset)
public_users.get('/isbn/:isbn', async (req, res) => {
  try {
    const response = await axios.get(API_URL);
    const book = response.data[req.params.isbn];

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    return res.status(200).json(book);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve book' });
  }
});

// Get books by author
public_users.get('/author/:author', async (req, res) => {
  try {
    const response = await axios.get(API_URL);
    const author = decodeURIComponent(req.params.author).toLowerCase();

    const result = Object.values(response.data).filter(
      book => book.author.toLowerCase() === author
    );

    if (result.length === 0) {
      return res.status(404).json({ message: 'Author not found' });
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve books' });
  }
});

// Get books by title
public_users.get('/title/:title', async (req, res) => {
  try {
    const response = await axios.get(API_URL);
    const title = decodeURIComponent(req.params.title).toLowerCase();

    const result = Object.values(response.data).filter(
      book => book.title.toLowerCase().includes(title)
    );

    if (result.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: 'Unable to retrieve books' });
  }
});

// Get book review
public_users.get('/review/:isbn', (req, res) => {
  return res.status(501).json({ message: 'Review route not implemented' });
});

module.exports.general = public_users;
