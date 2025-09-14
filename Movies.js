import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { fetchMovies } from '../store/slices/movieSlice';
import { Card } from '../styles/theme';

const MoviesContainer = styled.div`
  padding: ${({ theme }) => theme.spacing.xl};
  max-width: 1200px;
  margin: 0 auto;
`;

const PageTitle = styled.h1`
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const MoviesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
`;

const MovieCard = styled(Card)`
  h3 {
    margin-bottom: ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }

  .rating {
    color: ${({ theme }) => theme.colors.warning};
    font-weight: 600;
  }
`;

const LoadingText = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

const Movies = () => {
  const dispatch = useDispatch();
  const { movies, isLoading } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  return (
    <MoviesContainer>
      <PageTitle>All Movies</PageTitle>
      {isLoading ? (
        <LoadingText>Loading movies...</LoadingText>
      ) : movies.length > 0 ? (
        <MoviesGrid>
          {movies.map((movie) => (
            <MovieCard key={movie._id}>
              <h3>{movie.title}</h3>
              <p>Director: {movie.director}</p>
              <p>Year: {movie.releaseYear}</p>
              <p>Genre: {movie.genre.join(', ')}</p>
              <p className="rating">Rating: {movie.averageRating}/5</p>
            </MovieCard>
          ))}
        </MoviesGrid>
      ) : (
        <LoadingText>No movies available at the moment.</LoadingText>
      )}
    </MoviesContainer>
  );
};

export default Movies;