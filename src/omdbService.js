// OMDB API Service
const OMDB_API_URL = "https://www.omdbapi.com/";
const OMDB_API_KEY = "95c65520"; // Activated API key

/**
 * Fetch movie data from OMDB API by title
 * @param {string} title - Movie title to search
 * @returns {Promise<Object>} Movie data
 */
export const fetchMovieFromOMDB = async (title) => {
  try {
    const response = await fetch(
      `${OMDB_API_URL}?t=${encodeURIComponent(
        title
      )}&type=movie&plot=full&apikey=${OMDB_API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch from OMDB API");
    }

    const data = await response.json();

    if (data.Response === "False") {
      console.warn(`Movie not found: ${title}`);
      return null;
    }

    // Transform OMDB data to our format
    return transformOMDBData(data);
  } catch (error) {
    console.error("Error fetching movie from OMDB:", error);
    return null;
  }
};

/**
 * Search for movies on OMDB API
 * @param {string} query - Search query
 * @returns {Promise<Array>} Array of movie results
 */
export const searchMoviesOnOMDB = async (query) => {
  try {
    const response = await fetch(
      `${OMDB_API_URL}?s=${encodeURIComponent(
        query
      )}&type=movie&apikey=${OMDB_API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to search on OMDB API");
    }

    const data = await response.json();

    if (data.Response === "False") {
      console.warn(`No results found for: ${query}`);
      return [];
    }

    return data.Search || [];
  } catch (error) {
    console.error("Error searching OMDB:", error);
    return [];
  }
};

/**
 * Transform OMDB data to our movie format
 * @param {Object} omdbData - Raw data from OMDB
 * @returns {Object} Transformed movie object
 */
const transformOMDBData = (omdbData) => {
  // Parse runtime to minutes
  const runtimeMinutes = parseInt(omdbData.Runtime);

  // Parse IMDB rating
  const rating = parseFloat(omdbData.imdbRating);

  // Parse year
  const year = parseInt(omdbData.Year);

  // Determine genre (take first genre if multiple)
  const genre = omdbData.Genre
    ? omdbData.Genre.split(",")[0].trim()
    : "Unknown";

  // Determine mood based on genre and plot (simple logic)
  const mood = determineMood(genre, omdbData.Plot);

  return {
    id: omdbData.imdbID,
    title: omdbData.Title,
    genre: genre,
    mood: mood,
    duration: isNaN(runtimeMinutes) ? 120 : runtimeMinutes,
    rating: isNaN(rating) ? 7.0 : rating,
    year: isNaN(year) ? new Date().getFullYear() : year,
    description: omdbData.Plot || "No description available",
    imageUrl:
      omdbData.Poster !== "N/A"
        ? omdbData.Poster
        : "https://via.placeholder.com/200x300?text=No+Poster",
    directors: omdbData.Director || "Unknown",
    actors: omdbData.Actors || "Unknown",
  };
};

/**
 * Determine mood based on genre and plot
 * @param {string} genre - Movie genre
 * @param {string} plot - Movie plot
 * @returns {string} Suggested mood
 */
const determineMood = (genre, plot) => {
  const genreLower = genre.toLowerCase();
  const plotLower = plot ? plot.toLowerCase() : "";

  // Define mood mappings
  const moodMap = {
    comedy: "Hilarious",
    action: "Exciting",
    drama: "Emotional",
    thriller: "Suspenseful",
    horror: "Scary",
    animation: "Joyful",
    "sci-fi": "Mind-Bending",
    romance: "Romantic",
    crime: "Intense",
    adventure: "Epic",
  };

  // Check if genre matches any mood
  for (const [key, mood] of Object.entries(moodMap)) {
    if (genreLower.includes(key)) {
      return mood;
    }
  }

  // If no genre match, analyze plot for keywords
  if (plotLower.includes("inspiring") || plotLower.includes("hope")) {
    return "Inspirational";
  }
  if (plotLower.includes("love") || plotLower.includes("romance")) {
    return "Romantic";
  }
  if (plotLower.includes("funny") || plotLower.includes("laugh")) {
    return "Hilarious";
  }
  if (plotLower.includes("danger") || plotLower.includes("dark")) {
    return "Intense";
  }

  return "Unknown";
};

/**
 * Get multiple movies from OMDB
 * @param {Array<string>} titles - Array of movie titles
 * @returns {Promise<Array>} Array of movie objects
 */
export const fetchMultipleMovies = async (titles) => {
  const promises = titles.map((title) => fetchMovieFromOMDB(title));
  const results = await Promise.all(promises);

  // Filter out null values (failed requests)
  return results.filter((movie) => movie !== null);
};
