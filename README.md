# TravelMate — Smart Travel Planner

TravelMate is a responsive front-end travel planning application. It helps users discover destinations, create trips, organize day-by-day activities, estimate budgets, save favourite places and maintain a packing checklist.

## Features

- Destination discovery with text search, category filters and budget filters
- Favourite destinations
- Create, view and delete trips
- Day-by-day itinerary builder
- Export an itinerary as a text file
- Travel budget calculator with per-person and per-day estimates
- Save budget estimates to My Trips
- Interactive packing checklist with custom items and progress indicator
- Responsive layout for desktop, tablet and mobile
- Browser persistence using `localStorage`

## Tech stack

- HTML5
- CSS3 (Grid, Flexbox, responsive media queries)
- Vanilla JavaScript (ES6+)
- Browser Local Storage API

No backend, API key, framework or build process is required.

## Run locally

1. Download or clone this repository.
2. Open the `TravelMate` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Explore destinations and create a sample trip.

## Project structure

```text
TravelMate/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
└── README.md
```

## Data and privacy

Trip details, favourites and packing checklist progress are stored in the browser's local storage on the device being used. This demo does not send personal trip data to a server. Clearing browser site data may erase saved plans. Do not enter sensitive personal information.

Destination descriptions and estimated prices are sample content for demonstration. Prices are illustrative, not live quotes. Destination photography is loaded from Unsplash and therefore requires an internet connection.

## Future enhancements

- Connect a trusted destinations or weather API
- Add user accounts and cloud database storage
- Add interactive maps and route planning
- Add real accommodation and transport price integrations
- Add collaborative trip planning and shareable itineraries
- Add automated tests and a deployment workflow

## Suggested manual test checklist

- Search for a destination by name and country.
- Filter by category and budget; confirm the results update.
- Save and unsave a favourite destination.
- Create a trip and confirm it appears under My Trips and Overview.
- Add activities to different itinerary days.
- Export an itinerary and inspect the downloaded text file.
- Calculate a budget with different traveller counts and save it.
- Tick packing items, add a custom item and reload the page.
- Test the layout at desktop and mobile widths.
- Refresh the page and confirm locally saved data remains.

## Disclaimer

TravelMate is a portfolio demonstration, not a booking service. Always verify travel requirements, safety information, opening times and prices with official providers before making real travel arrangements.
