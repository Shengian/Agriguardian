# AgriGuardian - AI Crop Surveillance System

A modern React + TailwindCSS website for AI-based crop surveillance and disease detection. AgriGuardian is an autonomous hybrid robot that protects crops by combining drone-based air surveillance and rover-based ground monitoring.

## Features

- **Live Surveillance**: Connect to ESP32-CAM for real-time crop monitoring
- **Weather Dashboard**: Auto-detects your location and shows weather forecasts (using free wttr.in API - no API key required)
- **AI Disease Detection**: Automated plant disease detection with eco-friendly solutions
- **Beautiful UI**: Gold-themed design with smooth animations using Framer Motion
- **Auto-Location**: Automatically detects and displays weather for your current location

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Logo Image

Place your `AGRIGUARDIAN.jpg` logo file in the `public/` folder:

```
public/AGRIGUARDIAN.jpg
```

The logo will automatically appear on the splash screen and navbar.

**Note**: Weather API uses free wttr.in service - no API key required!

### 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Backend Setup

The Detection page expects a backend server running on `http://localhost:5000` with the following endpoint:

```
GET http://localhost:5000/latest_detection
```

Response format:
```json
{
  "image_url": "http://example.com/image.jpg",
  "disease": "Leaf Blight",
  "confidence": 0.87,
  "solution": "Apply eco-friendly fungicide...",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

## Project Structure

```
src/
 ├── assets/          # Logo and images
 ├── components/      # Reusable components
 │   ├── SplashScreen.jsx
 │   └── Navbar.jsx
 ├── pages/           # Page components
 │   ├── Home.jsx
 │   ├── LiveStream.jsx
 │   ├── Weather.jsx
 │   └── Detection.jsx
 ├── App.jsx          # Main app component with routing
 ├── main.jsx         # Entry point
 └── index.css        # Global styles
```

## Technologies Used

- React 18
- Vite
- TailwindCSS
- Framer Motion
- React Router
- Axios

## Git Setup

To push this project to GitHub:

1. **Install Git** (if not installed): https://git-scm.com/download/win

2. **Initialize and push**:
```bash
git init
git add .
git commit -m "Initial commit: AgriGuardian project"
git remote add origin https://github.com/YOUR_USERNAME/agriguardian.git
git branch -M main
git push -u origin main
```

See `GIT_SETUP.md` for detailed instructions.

## License

MIT





