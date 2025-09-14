const express = require('express');
const router = express.Router();
const {
  getAllMovies,
  getMovieById,
  getFeaturedMovies
} = require('../controllers/movieController');

router.get('/', getAllMovies);
router.get('/featured', getFeaturedMovies);
router.get('/:id', getMovieById);

module.exports = router;