// Movie database with metrics
const movies = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    genre: "Drama",
    mood: "Inspirational",
    duration: 142,
    rating: 9.3,
    year: 1994,
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency. A tale of hope, friendship, and the power of determination against impossible odds.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2E2ZC00NmU2LWE1ZTEtMDUzNTQ4ZjAzNjQ0XkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg",
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "Action",
    mood: "Intense",
    duration: 152,
    rating: 9.0,
    year: 2008,
    description:
      "When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on Gotham. Batman must accept one of the greatest psychological and physical tests to fight injustice.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODUxN15BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
  },
  {
    id: 3,
    title: "Inception",
    genre: "Sci-Fi",
    mood: "Mind-Bending",
    duration: 148,
    rating: 8.8,
    year: 2010,
    description:
      "A skilled thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO. A mind-bending exploration of reality, dreams, and the subconscious.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzc5MzAxN15BMl5BanBnXkFtZTcwODk3ODg2Mw@@._V1_SX300.jpg",
  },
  {
    id: 4,
    title: "Forrest Gump",
    genre: "Drama",
    mood: "Heartwarming",
    duration: 142,
    rating: 8.8,
    year: 1994,
    description:
      "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75, whose simple wisdom influences the course of 20th-century history while pursuing his childhood sweetheart.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BNWIwODRlYTEtODhkYi00NjMwLWEwYmItMzQ2ODI4OTVmMzVlXkEyXkFqcGdeQXVyLjM4NjEwNjc@._V1_SX300.jpg",
  },
  {
    id: 5,
    title: "The Hangover",
    genre: "Comedy",
    mood: "Hilarious",
    duration: 100,
    rating: 7.7,
    year: 2009,
    description:
      "Three buddies wake up from a bachelor party in Las Vegas with no memory of the previous night and a missing groom. They must retrace their steps and find him before the wedding.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BMjNkMzc2N2UtNjVmYS00NzU5LTg0MGEtMzMyYWE5MzBjYTc0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  },
  {
    id: 6,
    title: "Parasite",
    genre: "Thriller",
    mood: "Suspenseful",
    duration: 132,
    rating: 8.6,
    year: 2019,
    description:
      "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan. A masterpiece of social commentary wrapped in thrilling suspense.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BYWZlYmEwNDgtYTAxNC00M2Q4LWJiNzEtYTI4YTIzNTg5NTVkXkEyXkFqcGdeQXVyNzg5OTk2OA@@._V1_SX300.jpg",
  },
  {
    id: 7,
    title: "The Lion King",
    genre: "Animation",
    mood: "Joyful",
    duration: 88,
    rating: 8.5,
    year: 1994,
    description:
      "Lion prince Simba flees his kingdom after the death of his father, only to discover the truth about his past and his responsibility to reclaim his throne from his treacherous uncle.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BYTYxNGMyNGYtMmYzMC00MzMyLWE2YjgtYWUyNGFjYzc1ODA1XkEyXkFqcGdeQXVyNjY5NDk5NzA@._V1_SX300.jpg",
  },
  {
    id: 8,
    title: "Interstellar",
    genre: "Sci-Fi",
    mood: "Epic",
    duration: 169,
    rating: 8.6,
    year: 2014,
    description:
      "A team of explorers travel through a wormhole near Saturn in search of a new home for humanity. An epic journey through space and time exploring love, sacrifice, and survival.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDAtMmE0Ni00ZTA4LWI5MTAtMzlkZDI1MzEwMzA1XkEyXkFqcGdeQXVyMzQ0MjM5NjU@._V1_SX300.jpg",
  },
  {
    id: 9,
    title: "Pulp Fiction",
    genre: "Crime",
    mood: "Edgy",
    duration: 154,
    rating: 8.9,
    year: 1994,
    description:
      "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption. A groundbreaking non-linear narrative masterpiece.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BNGNkMDk3ODgtNWY3OS00NDJlLWFmZTgtNTg2OWM3NTYwMDA1XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
  },
  {
    id: 10,
    title: "Spirited Away",
    genre: "Animation",
    mood: "Magical",
    duration: 125,
    rating: 8.6,
    year: 2001,
    description:
      "During her family's move, a sullen girl wanders into a world ruled by gods, witches, and spirits. She must use her wits and courage to survive and find the magical bathhouse and restore balance.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWIwLWFmZTEtYWY3Y2FjYTExNmU4XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
  },
  {
    id: 11,
    title: "The Avengers",
    genre: "Action",
    mood: "Exciting",
    duration: 143,
    rating: 8.0,
    year: 2012,
    description:
      "Earth's mightiest heroes must come together and learn to fight as a team to save the planet from an alien threat. A groundbreaking assembly of superheroes in an action-packed adventure.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjEtODMwYS00MDI3LWI4ZDQtOTMyMWI2MGVkZTQ0XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
  },
  {
    id: 12,
    title: "Goodfellas",
    genre: "Crime",
    mood: "Intense",
    duration: 146,
    rating: 8.7,
    year: 1990,
    description:
      "The story of Henry Hill and his life in the mafia, covering his relationship with his wife Karen Hill and his mobster partners in crime. A gripping tale of ambition, betrayal, and the cost of the criminal life.",
    imageUrl:
      "https://m.media-amazon.com/images/M/MV5BY2NkZjk0ZmEtYzRjYS00OTc0LWE2YjEtYzhlY2JhMGIwNTVlXkEyXkFqcGdeQXVyNjU0OTQ0ODE@._V1_SX300.jpg",
  },
];

// Recommendation algorithm
export const getMovieRecommendation = (preferences, moviesArray = movies) => {
  const { genres, moods, maxDuration, minRating } = preferences;

  // Start with all movies
  let filtered = moviesArray;

  // Apply filters only if they are set
  if (genres.length > 0) {
    filtered = filtered.filter((movie) =>
      genres.includes(movie.genre)
    );
  }

  if (moods.length > 0) {
    filtered = filtered.filter((movie) =>
      moods.includes(movie.mood)
    );
  }

  if (maxDuration && maxDuration !== "") {
    filtered = filtered.filter((movie) =>
      movie.duration <= parseInt(maxDuration)
    );
  }

  if (minRating && minRating !== "") {
    filtered = filtered.filter((movie) =>
      movie.rating >= parseFloat(minRating)
    );
  }

  // If no movies match after filtering, return a random movie from the full list
  if (filtered.length === 0) {
    console.warn("No movies match the selected criteria. Showing random movie instead.");
    return moviesArray[Math.floor(Math.random() * moviesArray.length)];
  }

  // Return random movie from filtered list
  return filtered[Math.floor(Math.random() * filtered.length)];
};

export default movies;
