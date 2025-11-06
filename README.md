# Neo Glass React - MLOps Dashboard

A modern, standalone glassmorphism-style dashboard for visualizing machine learning experiment results.

## ✨ Features

- **Fully Standalone**: No dependencies on parent project - runs independently
- **Sample Data Included**: Works out of the box with built-in sample data
- **Glassmorphism UI**: Modern, frosted glass design with dark theme
- **Real-time Search**: Filter experiments by run ID, comments, or parameters
- **Smart Sorting**: Sort by RMSE, MAE, or R² scores
- **Detailed Views**: Click any run to see comprehensive details
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

## 🚀 Quick Start

### 1. First Time Setup

Run the setup script to install dependencies:

**Windows:**
```bash
# Double-click setup.bat
# OR run in command prompt:
setup.bat
```

**Mac/Linux:**
```bash
npm install
```

### 2. Start the Application

**Windows:**
```bash
# Double-click start.bat
# OR run in command prompt:
start.bat
```

**Mac/Linux:**
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`

## 📊 Using Your Own Data

### Option 1: Public Folder (Recommended)

1. Create a `public` folder in the project root
2. Add your `results.json` file with this structure:

```json
[
  {
    "run_id": "experiment_001",
    "params": {
      "n_estimators": 100,
      "max_depth": 10
    },
    "metrics": {
      "rmse": 0.020564,
      "mae": 0.007326,
      "r2": 0.84723
    },
    "git_commit": "abc123",
    "comments": "Initial baseline model.",
    "plots": {
      "residuals": "plots/residuals.png",
      "feature_importance": "plots/feature_importance.png"
    }
  }
]
```

### Option 2: Update Sample Data

Edit `src/sampleData.js` to include your experiments.

## 📁 Project Structure

```
neo-glass-react/
├── src/
│   ├── components/
│   │   ├── DetailsPanel.jsx    # Experiment details sidebar
│   │   ├── RunCard.jsx         # Individual run card
│   │   ├── RunsGrid.jsx        # Grid of all runs
│   │   └── SummaryStats.jsx    # Summary statistics
│   ├── App.jsx                 # Main application
│   ├── main.jsx                # Entry point
│   ├── index.css               # Styles
│   └── sampleData.js           # Sample experiment data
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Build configuration
├── tailwind.config.js          # Styling configuration
├── setup.bat                   # Windows setup script
├── start.bat                   # Windows start script
└── README.md                   # This file
```

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🎨 Customization

### Change Colors

Edit `src/index.css` to customize the glassmorphism colors and theme:

```css
:root {
  --accent: #3b82f6;  /* Blue accent color */
  --flair: #10b981;   /* Green success color */
}
```

### Modify Components

- **Search/Filter**: Edit `src/App.jsx`
- **Run Cards**: Edit `src/components/RunCard.jsx`
- **Details Panel**: Edit `src/components/DetailsPanel.jsx`

## 📦 Technologies

- **React** 18.3.1 - UI Framework
- **Vite** 7.2.1 - Fast build tool
- **Tailwind CSS** 3.4.14 - Utility-first CSS
- **React Icons** 5.3.0 - Beautiful icons

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

This creates a `dist` folder ready for deployment.

### Deploy To:

- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist` folder
- **GitHub Pages**: Upload `dist` contents
- **Any Static Host**: Upload `dist` folder

## 🔧 Troubleshooting

**Dependencies not installing?**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

**Port 3000 already in use?**
- Edit `vite.config.js` and change the port number

**Data not showing?**
- Check browser console for errors
- Verify `results.json` is in the `public` folder OR
- Ensure `sampleData.js` exists in `src` folder

## 📝 License

MIT License - Free to use for any purpose!

## 🤝 Contributing

This is a standalone component. Feel free to fork and customize for your needs!

---

**Made with ❤️ for MLOps Engineers**
