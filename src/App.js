import React, { useState, useEffect } from "react";
import "./App.css";
import movies, { getMovieRecommendation } from "./movies";
import { fetchMultipleMovies } from "./omdbService";

function App() {
  const [moviesData, setMoviesData] = useState(movies);
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedMoods, setSelectedMoods] = useState([]);
  const [maxDuration, setMaxDuration] = useState("");
  const [minRating, setMinRating] = useState("");
  const [recommendation, setRecommendation] = useState(null);
  const [showRecommendation, setShowRecommendation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [useOMDB, setUseOMDB] = useState(false);

  // Get unique genres and moods from movies
  const genres = [...new Set(moviesData.map((m) => m.genre))];
  const moods = [...new Set(moviesData.map((m) => m.mood))];

  // Load OMDB movies on toggle
  const handleToggleOMDB = async () => {
    if (!useOMDB) {
      setLoading(true);
      try {
        const omdbMovies = await fetchMultipleMovies([
          "The Shawshank Redemption",
          "The Dark Knight",
          "Inception",
          "Forrest Gump",
          "The Hangover",
          "Parasite",
          "The Lion King",
          "Interstellar",
          "Pulp Fiction",
          "Spirited Away",
          "The Avengers",
          "Goodfellas",
        ]);
        setMoviesData(omdbMovies.length > 0 ? omdbMovies : movies);
        setUseOMDB(true);
      } catch (error) {
        console.error("Error loading OMDB movies:", error);
        setMoviesData(movies);
      } finally {
        setLoading(false);
      }
    } else {
      setMoviesData(movies);
      setUseOMDB(false);
    }
  };

  const handleGenreChange = (genre) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const handleMoodChange = (mood) => {
    setSelectedMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  const handleGetRecommendation = () => {
    const preferences = {
      genres: selectedGenres,
      moods: selectedMoods,
      maxDuration,
      minRating,
    };
    const movie = getMovieRecommendation(preferences, moviesData);
    setRecommendation(movie);
    setShowRecommendation(true);
  };

  const handleReset = () => {
    setSelectedGenres([]);
    setSelectedMoods([]);
    setMaxDuration("");
    setMinRating("");
    setRecommendation(null);
    setShowRecommendation(false);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>🎬 Movie Recommendation Engine</h1>
        <p>Tell us what you like, and we'll find the perfect movie for you!</p>
        <div className="omdb-toggle">
          <button
            className={`toggle-btn ${useOMDB ? "active" : ""}`}
            onClick={handleToggleOMDB}
            disabled={loading}
          >
            {loading
              ? "Loading OMDB Data..."
              : `${useOMDB ? "Using OMDB" : "Use OMDB"}`}
          </button>
          {useOMDB && <span className="omdb-badge">Live OMDB Data</span>}
        </div>
      </header>

      <div className="content">
        <div className="form-section">
          <div className="form-group">
            <h3>What's Your Favorite Genre?</h3>
            <div className="checkbox-group">
              {genres.map((genre) => (
                <label key={genre} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedGenres.includes(genre)}
                    onChange={() => handleGenreChange(genre)}
                  />
                  {genre}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <h3>What Mood Are You In?</h3>
            <div className="checkbox-group">
              {moods.map((mood) => (
                <label key={mood} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedMoods.includes(mood)}
                    onChange={() => handleMoodChange(mood)}
                  />
                  {mood}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="duration">Maximum Duration (minutes):</label>
            <input
              id="duration"
              type="number"
              value={maxDuration}
              onChange={(e) => setMaxDuration(e.target.value)}
              placeholder="e.g., 120"
              min="1"
              max="300"
            />
          </div>

          <div className="form-group">
            <label htmlFor="rating">Minimum Rating:</label>
            <select
              id="rating"
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
            >
              <option value="">Any Rating</option>
              <option value="7">7.0+</option>
              <option value="7.5">7.5+</option>
              <option value="8">8.0+</option>
              <option value="8.5">8.5+</option>
              <option value="9">9.0+</option>
            </select>
          </div>

          <div className="button-group">
            <button
              className="btn btn-primary"
              onClick={handleGetRecommendation}
              disabled={loading}
            >
              Get Movie Recommendation
            </button>
            <button className="btn btn-secondary" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>

        {showRecommendation && recommendation && (
          <div className="recommendation-section">
            <h2>✨ We Recommend:</h2>
            <div className="movie-card">
              <img
                src={recommendation.imageUrl}
                alt={recommendation.title}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/200x300?text=No+Poster";
                }}
              />
              <div className="movie-info">
                <h3>{recommendation.title}</h3>
                <div className="movie-details">
                  <p>
                    <strong>Year:</strong> {recommendation.year}
                  </p>
                  <p>
                    <strong>Genre:</strong> {recommendation.genre}
                  </p>
                  <p>
                    <strong>Mood:</strong> {recommendation.mood}
                  </p>
                  <p>
                    <strong>Duration:</strong> {recommendation.duration} minutes
                  </p>
                  <p>
                    <strong>Rating:</strong> ⭐ {recommendation.rating}/10
                  </p>
                </div>
                <p className="movie-description">
                  {recommendation.description}
                </p>
                {recommendation.directors &&
                  recommendation.directors !== "Unknown" && (
                    <p className="movie-detail-extra">
                      <strong>Directors:</strong> {recommendation.directors}
                    </p>
                  )}
                {recommendation.actors &&
                  recommendation.actors !== "Unknown" && (
                    <p className="movie-detail-extra">
                      <strong>Cast:</strong> {recommendation.actors}
                    </p>
                  )}
                <button
                  className="btn btn-primary"
                  onClick={handleGetRecommendation}
                >
                  Get Another Recommendation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
