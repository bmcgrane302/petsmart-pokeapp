# --- Pokémon App ---


A Next.js application that displays random Pokémon using the PokéAPI.

## Features

- **Random Pokémon Grid**: Displays 4 random Pokémon on page load
- **Pokémon Details**: Click any Pokémon to view abilities and moves
- **Responsive Design**: Works on mobile and desktop
- **Error Handling**: Handles 404s and API failures gracefully

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **PokéAPI**

## Getting Started

1. **Install dependencies:**
```bash
   npm install
```

2. **Run the development server:**
```bash
   npm run dev
```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure
```
├── app/
│   ├── layout.tsx           # Root layout with navigation
│   ├── page.tsx             # Home page with Pokémon grid
│   └── pokemon/
│       └── [id]/
│           └── page.tsx     # Pokémon detail page
├── components/
│   └── Nav.tsx              # Navigation component
└── README.md
```

## How It Works

1. On load, the app fetches the total Pokémon count from the API
2. Generates 4 random IDs and validates them against the API
3. Displays Pokémon with their official artwork
4. Click any Pokémon to see detailed abilities and moves

## API Reference

- **PokéAPI**: https://pokeapi.co/
- **Endpoints used:**
  - `/api/v2/pokemon?limit=1` - Get total count
  - `/api/v2/pokemon/{id}` - Get Pokémon details

## Notes

- Handles gaps in Pokémon IDs (404s) by retrying with new random IDs
- Uses recursion for fetching valid random Pokémon
- Implements proper TypeScript types for API responses