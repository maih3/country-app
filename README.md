# Country Search Application

A modern web application for searching through a list of countries, built with React.js (frontend) and Node.js with Express (backend).

## Features

- 🔍 **Search Functionality**: Type to search through 31 countries with case-insensitive partial matching
- ⚡ **Real-time Results**: Results update as you type (with 300ms debounce)
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices
- 🔎 **Highlighted Matches**: Search terms are highlighted in results

## Technical Stack

### Frontend
- **React.js** 18.2.0
- **CSS3** for styling with modern features (backdrop-filter, gradients)

### Backend
- **Node.js** with **Express.js** framework
- **SQLite** database for data persistence
- **CORS** enabled for cross-origin requests

## Project Structure

```
country-app/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── init-db.js         # Database initialization script
│   ├── package.json       # Backend dependencies
│   └── countries.db       # SQLite database (created on init)
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── App.js         # Main App component
│   │   ├── App.css        # App styles
│   │   ├── index.js       # React entry point
│   │   ├── index.css      # Global styles
│   │   └── components/
│   │       ├── SearchInput.js      # Search input component
│   │       ├── SearchInput.css
│   │       ├── CountryList.js      # Country list component
│   │       └── CountryList.css
│   └── package.json       # Frontend dependencies
└── README.md

```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Steps

1. **Clone or navigate to the project directory**

2. **Set up the Backend**
   ```bash
   cd backend
   npm install
   npm run init-db
   ```

3. **Set up the Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

## Running the Application

### Start the Backend Server
```bash
cd backend
npm start
```
The backend will run on `http://localhost:5000`

### Start the Frontend (in a new terminal)
```bash
cd frontend
npm start
```
The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### GET `/api/countries`
Search countries by name (case-insensitive, partial match)
- **Query Parameters:**
  - `search` (optional): Search term
- **Example:** `/api/countries?search=eden`
- **Response:** `["Sweden"]`

### GET `/api/countries/all`
Get all countries
- **Response:** `["Albania", "Andorra", ...]`

### GET `/api/health`
Health check endpoint
- **Response:** `{"status": "ok"}`

## Search Examples

- Searching for "eden" returns: **Sweden**
- Searching for "united" returns: **United States of America, United Kingdom**
- Searching for "ireland" returns: **Ireland** (case-insensitive)
- Searching for "korea" returns: **South Korea**

## Technical Decisions

### Why SQLite?
- Lightweight and perfect for small datasets
- No server setup required
- Embedded database that works out of the box
- ACID compliant for data integrity

### Why React?
- Component-based architecture for maintainability
- Efficient re-rendering with state management
- Large ecosystem and community support
- Modern development experience

### Architecture
- **Separation of Concerns**: Frontend and backend are completely separate
- **RESTful API**: Standard HTTP requests for data fetching
- **Debounced Search**: Reduces API calls and improves performance
- **Database Persistence**: Countries stored in SQLite for reliability

## Potential Improvements

1. **Performance**
   - Implement pagination for large result sets
   - Add server-side caching (Redis)
   - Optimize database queries with indexes

2. **Features**
   - Add country flags and additional details
   - Implement fuzzy search for better results
   - Add keyboard navigation (arrow keys)

3. **User Experience**
   - Add loading skeletons
   - Implement search history
   - Add animations for results appearing

4. **DevOps**
   - Docker containerization
   - CI/CD pipeline
   - Unit and integration tests

5. **Scalability**
   - Deploy to cloud services (AWS, Azure, Heroku)
   - Add authentication if needed
   - Implement rate limiting

## License

ISC

