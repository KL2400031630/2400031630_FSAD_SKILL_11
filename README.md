# React API Integration - Skill 11

A comprehensive React application demonstrating data fetching from multiple sources: local JSON files, public APIs, and fake APIs. This project implements core React concepts including `useState`, `useEffect`, `fetch()`, and `axios`.

## Project Overview

This application is organized into four main parts:

### Part A – Fetching from Local JSON

- **Component:** `LocalUserList.jsx`
- **Data Source:** `public/users.json` (6 local user records)
- **Method:** Fetch API
- **Features:**
  - Load user data from local JSON file
  - Display name, email, and phone
  - Loading and error state handling

### Part B – Fetching from JSONPlaceholder

- **Component:** `UserList.jsx`
- **Data Source:** https://jsonplaceholder.typicode.com/users
- **Method:** Fetch API
- **Features:**
  - Fetch 10 users from public API
  - Display name, email, and phone
  - Comprehensive error and loading states

### Part C – Fetching from Fake API with Filtering

- **Component:** `FakePostList.jsx`
- **Data Source:** https://dummyjson.com/posts
- **Method:** Axios HTTP client
- **Features:**
  - Fetch posts using Axios
  - Filter posts by User ID via dropdown
  - Refresh button to reload data
  - Display title, body, tags, and user ID

### Part D – Integration & Navigation

- **Component:** `Dashboard.jsx`
- **Features:**
  - Navigation bar with hyperlinks/buttons
  - Centralized access to all three components
  - Home page with feature overview
  - Responsive design

## Project Structure

```
Skill11/
├── public/
│   ├── index.html
│   └── users.json (5-6 user records)
├── src/
│   ├── components/
│   │   ├── LocalUserList.jsx (Part A)
│   │   ├── UserList.jsx (Part B)
│   │   ├── FakePostList.jsx (Part C)
│   │   └── Dashboard.jsx (Part D)
│   ├── App.jsx (Main App Component)
│   ├── App.css (Styling)
│   └── index.js (React Entry Point)
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation Steps

1. **Navigate to the project directory:**

   ```bash
   cd "c:\KL University\2-2\fsad\class\lab\Skill11"
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm start
   ```

4. **Open your browser:**
   - The application will automatically open at `http://localhost:3000`
   - If not, manually navigate to this URL

## Usage

### Navigation

- Use the **Navigation Bar** at the top to switch between different components
- Each button represents a different data fetching scenario

### Features

#### Local Users List

- Click "Local Users" to view data from local JSON file
- Shows 6 predefined users with contact information
- Demonstrates loading and error handling

#### Users API

- Click "Users API" to fetch from JSONPlaceholder
- Displays 10 users from the public REST API
- Shows network request handling with Fetch API

#### Fake API Posts

- Click "Fake API Posts" to view posts from DummyJSON
- **Filter by User ID:** Select from dropdown to filter posts by user
- **Refresh Button:** Reload all posts from the API
- Shows real-world async data handling with Axios

## Key Concepts Demonstrated

### React Hooks

- **useState:** Manage component state (data, loading, errors)
- **useEffect:** Trigger API calls when component mounts

### HTTP Requests

- **Fetch API:** Used in LocalUserList and UserList components
- **Axios:** Used in FakePostList component

### State Management

- Loading states with spinner animation
- Error handling with user-friendly messages
- Data filtering and dynamic updates

### UI/UX Features

- Responsive grid layout for posts
- Table format for user data
- Smooth animations and transitions
- Mobile-responsive design

## API Endpoints

| Component     | Endpoint                                     | Method |
| ------------- | -------------------------------------------- | ------ |
| LocalUserList | `/users.json`                                | Fetch  |
| UserList      | `https://jsonplaceholder.typicode.com/users` | Fetch  |
| FakePostList  | `https://dummyjson.com/posts`                | Axios  |

## Styling

The application uses a modern, professional design with:

- **Color Scheme:** Purple gradient (#667eea to #764ba2)
- **Responsive Grid Layout:** Adapts to different screen sizes
- **Interactive Elements:** Hover effects and animations
- **Accessibility:** Clear visual hierarchy and readable fonts

### CSS Features

- Custom animations (fadeIn, pulse)
- Responsive media queries (mobile, tablet, desktop)
- Card-based design for content
- Gradient backgrounds

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Dependencies

- **react:** 18.2.0 - UI framework
- **react-dom:** 18.2.0 - DOM rendering
- **axios:** 1.6.0 - HTTP client library
- **react-scripts:** 5.0.1 - Build and development tools

## Build & Deployment

### Development Build

```bash
npm start
```

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Error Handling

The application includes comprehensive error handling:

- Network errors display user-friendly error messages
- Loading states prevent UI inconsistencies
- Try-catch blocks catch and log errors
- Conditional rendering based on state

## Performance Considerations

- Components fetch data only once on mount (useEffect cleanup)
- Efficient state updates prevent unnecessary re-renders
- Debounced filter changes for smooth performance
- Lazy loading of components through Dashboard

## Future Enhancements

- Add pagination for large datasets
- Implement caching strategy for API responses
- Add sorting functionality
- Implement search functionality across components
- Add local storage for favorites
- Create custom hooks for data fetching

## Author Notes

This project is designed as an educational tool to understand:

1. How React components manage asynchronous operations
2. Different approaches to fetching data (Fetch API vs Axios)
3. Building user-friendly interfaces with loading/error states
4. Component composition and navigation patterns
5. Responsive CSS design principles

## Support & References

- [React Documentation](https://react.dev)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Axios Documentation](https://axios-http.com)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com)
- [DummyJSON](https://dummyjson.com)

---

**Last Updated:** April 2026  
**FSAD Workbook - Skill 11**
