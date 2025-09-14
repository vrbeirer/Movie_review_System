import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { fetchFeaturedMovies } from '../store/slices/movieSlice';
import { Card } from '../styles/theme';

const HomeContainer = styled.div`
  padding: ${({ theme }) => theme.spacing.xl};
  max-width: 1200px;
  margin: 0 auto;
`;

const HeroSection = styled.section`
  text-align: center;
  padding: ${({ theme }) => theme.spacing['4xl']} 0;

  h1 {
    font-size: ${({ theme }) => theme.fontSizes['4xl']};
    margin-bottom: ${({ theme }) => theme.spacing.lg};
    background: ${({ theme }) => theme.colors.gradientPrimary};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  p {
    font-size: ${({ theme }) => theme.fontSizes.lg};
    color: ${({ theme }) => theme.colors.textSecondary};
    margin-bottom: ${({ theme }) => theme.spacing.xl};
  }
`;

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const MoviesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
  margin-top: ${({ theme }) => theme.spacing.xl};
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

const Home = () => {
  const dispatch = useDispatch();
  const { featuredMovies, isLoading } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchFeaturedMovies());
  }, [dispatch]);

  return (
    <HomeContainer>
      <HeroSection>
        <h1>Welcome to CineReview</h1>
        <p>Discover, review, and share your favorite movies with the community</p>
      </HeroSection>

      <section>
        <SectionTitle>Featured Movies</SectionTitle>
        {isLoading ? (
          <LoadingText>Loading featured movies...</LoadingText>
        ) : featuredMovies.length > 0 ? (
          <MoviesGrid>
            {featuredMovies.map((movie) => (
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
          <LoadingText>No featured movies available at the moment.</LoadingText>
        )}
      </section>
    </HomeContainer>
  );
};

export default Home;