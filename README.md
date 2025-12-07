# Movie Recommendation App

A React-based movie recommendation engine that suggests movies based on user preferences.

## Features

- **Genre Selection**: Choose from multiple movie genres
- **Mood Filtering**: Select the mood you're in (Inspirational, Intense, Heartwarming, etc.)
- **Duration Filter**: Set a maximum movie duration
- **Rating Filter**: Choose minimum rating threshold
- **Smart Recommendations**: Matches user preferences with movie database
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **React 18**: Frontend framework
- **CSS3**: Styling with gradient backgrounds and animations
- **JavaScript**: Movie database and recommendation algorithm

## Getting Started

### Installation

1. Navigate to the project directory:

```bash
cd c:\Users\HP\Desktop\duplicate_checker
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The app will open in your browser at `http://localhost:3000`

## Project Structure

```
src/
├── App.js           # Main component with form and recommendations
├── App.css          # Styling for the application
├── movies.js        # Movie database and recommendation algorithm
├── index.js         # React entry point
└── index.css        # Global styles

public/
└── index.html       # HTML template

package.json         # Project dependencies and scripts
```

## How It Works

1. The `movies.js` file contains a database of 12 movies with metrics:
   - Title, Genre, Mood, Duration, Rating, Year, Description
2. Users select their preferences through the form:

   - Choose genres and moods they like
   - Set maximum duration preference
   - Select minimum rating threshold

3. The `getMovieRecommendation()` function filters movies based on preferences and returns a random match

4. If no movies match all criteria, the highest-rated movie is recommended

## Available Movies

- The Shawshank Redemption (Drama)
- The Dark Knight (Action)
- Inception (Sci-Fi)
- Forrest Gump (Drama)
- The Hangover (Comedy)
- Parasite (Thriller)
- The Lion King (Animation)
- Interstellar (Sci-Fi)
- Pulp Fiction (Crime)
- Spirited Away (Animation)
- The Avengers (Action)
- Goodfellas (Crime)

## Customization

To add more movies, edit `src/movies.js` and add new objects to the `movies` array with the same structure.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## License

This project is open source and available for personal and educational use.
