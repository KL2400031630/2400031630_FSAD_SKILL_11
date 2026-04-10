# Quick Start Guide

## Prerequisites

- [Node.js](https://nodejs.org/) (v14+)
- [npm](https://www.npmjs.com/) (v6+)
- A code editor (VS Code recommended)

## Installation

1. Open terminal/PowerShell in the Skill11 folder
2. Run: `npm install`
3. Wait for all dependencies to install

## Running the Application

1. Run: `npm start`
2. Browser automatically opens to http://localhost:3000
3. If not, manually open http://localhost:3000

## Navigation

- Click the buttons in the navigation bar to switch between:
  - **Home:** Overview and feature cards
  - **Local Users:** Data from public/users.json
  - **Users API:** Data from JSONPlaceholder API
  - **Fake API Posts:** Data from DummyJSON with filtering

## Features

### Local Users

- Loads 6 predefined users from local JSON file
- Shows: ID, Name, Email, Phone

### Users API

- Fetches 10 users from JSONPlaceholder
- Shows: ID, Name, Email, Phone
- Live API data

### Fake API Posts

- Fetches posts from DummyJSON
- **Filter dropdown:** Select user ID to filter posts
- **Refresh button:** Reload data from API
- Shows: Post ID, Title, Body, Tags, User ID

## File Structure

```
src/
├── components/
│   ├── Dashboard.jsx (Navigation & Home)
│   ├── LocalUserList.jsx (Part A)
│   ├── UserList.jsx (Part B)
│   └── FakePostList.jsx (Part C)
├── App.jsx (Main component)
├── App.css (All styling)
└── index.js (Entry point)

public/
└── users.json (Local data)
```

## Troubleshooting

### npm install fails

- Delete node_modules folder
- Delete package-lock.json
- Run `npm install` again

### Port 3000 already in use

- Press Ctrl+C in terminal to stop
- Wait a moment, then run `npm start` again

### API not loading

- Check internet connection
- The APIs might be temporarily down
- Try refreshing the page

### CSS styling not applied

- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

## Building for Production

```bash
npm run build
```

Creates an optimized build in the `build` folder.

## Technologies Used

- React 18.2.0
- Fetch API
- Axios
- CSS3 (Responsive, Animations)

## Learning Resources

- [React Documentation](https://react.dev)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Axios Guide](https://axios-http.com)
