const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Movie title is required'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  genre: [{
    type: String,
    required: [true, 'At least one genre is required'],
    enum: ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 
           'Documentary', 'Drama', 'Fantasy', 'Horror', 'Romance', 
           'Sci-Fi', 'Thriller', 'Other']
  }],
  releaseYear: {
    type: Number,
    required: [true, 'Release year is required'],
    min: [1900, 'Release year cannot be before 1900'],
    max: [new Date().getFullYear() + 5, 'Release year too far in future']
  },
  director: {
    type: String,
    required: [true, 'Director is required'],
    trim: true
  },
  synopsis: {
    type: String,
    required: [true, 'Synopsis is required'],
    trim: true,
    maxlength: [2000, 'Synopsis cannot be more than 2000 characters']
  },
  posterUrl: {
    type: String,
    required: [true, 'Poster URL is required']
  },
  averageRating: { type: Number, default: 0, min: 0, max: 5 },
  totalReviews: { type: Number, default: 0, min: 0 },
  duration: { type: Number, required: true, min: 1 },
  language: { type: String, required: true, trim: true },
  featured: { type: Boolean, default: false },
  trending: { type: Boolean, default: false },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, {
  timestamps: true
});

// Indexes for better performance
movieSchema.index({ title: 'text', synopsis: 'text' });
movieSchema.index({ genre: 1 });
movieSchema.index({ averageRating: -1 });

module.exports = mongoose.model('Movie', movieSchema);