# Fantasy Worldbuilding Generator

A lightweight, single-page web application that generates imaginative fantasy worldbuilding elements for writers, tabletop RPG players, and creative storytellers.

## Features

- **Five Generator Categories**: Tribe/Culture, Creature, Artifact, Magic Ability, and Conflict Hook
- **Instant Generation**: Click a button to generate 1-3 random results
- **Copy to Clipboard**: Easily copy any result to use in your projects
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS
- **Fast & Static**: Built with Astro for optimal performance

## Tech Stack

- **Framework**: Astro (v5.16.9)
- **UI**: React (islands architecture)
- **Styling**: Tailwind CSS
- **State Management**: Local React state
- **Deployment**: Cloudflare Pages (static output)

## Project Structure

```
src/
├── pages/
│   └── index.astro        # Main page with React island
├── components/
│   ├── Generator.jsx      # Main generator component
│   └── ResultCard.jsx     # Individual result display
├── data/
│   ├── tribe.js          # Tribe/Culture data
│   ├── creature.js       # Creature data
│   ├── artifact.js       # Artifact data
│   ├── magic.js          # Magic Ability data
│   └── conflict.js       # Conflict Hook data
├── utils/
│   ├── random.js         # Random utility functions
│   └── generators.js     # Generator logic
└── styles/
    └── global.css        # Tailwind imports
```

## Development

```bash
# Install dependencies (if not already installed)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment to Cloudflare Pages

1. Connect your Git repository to Cloudflare Pages
2. Set build command: `npm run build`
3. Set build output directory: `dist`
4. Click "Save and Deploy"

The project is configured with static output (`output: 'static'` in `astro.config.mjs`) and requires no environment variables or server-side processing.

## Future Enhancements

- Add more generator categories
- Include a "Favorites" feature
- Add export functionality
- Create premium content packs
