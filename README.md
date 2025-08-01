# Plant ID Game v2

A full-stack plant identification game built with Node.js, Express, and Firebase. Players are presented with plant images and must identify them from multiple choice options. The game features a scoring system, lives, and a leaderboard.

## Features

- 🌿 **Plant Identification Game**: Test your knowledge of different plant species
- 🎯 **Scoring System**: Earn points for correct answers
- ❤️ **Lives System**: Three lives per game session
- 🏆 **Leaderboard**: Compete with other players globally
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🔥 **Firebase Integration**: Real-time data storage and synchronization
- 🎮 **Interactive UI**: Smooth animations and user feedback

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: Firebase Firestore
- **Styling**: Custom CSS with modern design principles
- **Fonts**: Inter (Google Fonts)

## Project Structure

```
plant-id-game-v2/
├── public/                 # Frontend files
│   ├── index.html         # Main HTML file
│   ├── style.css          # Stylesheet
│   ├── script.js          # Game logic
│   └── firebase-config.js # Firebase configuration
├── functions/             # Firebase Cloud Functions
│   ├── index.js          # Function definitions
│   └── package.json      # Function dependencies
├── server.js             # Express server
├── package.json          # Project dependencies
├── firebase.json         # Firebase configuration
├── firestore.rules       # Firestore security rules
└── firestore.indexes.json # Firestore indexes
```

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/plant-id-game-v2.git
   cd plant-id-game-v2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore Database
   - Download your Firebase config and update `public/firebase-config.js`
   - Deploy Firestore rules: `firebase deploy --only firestore:rules`

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Game Rules

- You start with 3 lives
- Each correct answer earns you points
- Wrong answers cost you a life
- Game ends when you run out of lives
- Submit your score to compete on the leaderboard

## Deployment

### Local Development
```bash
npm start
```

### Production Deployment
1. Deploy to Firebase Hosting:
   ```bash
   firebase deploy
   ```

2. Or deploy to other platforms like Heroku, Vercel, or Netlify

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Plant images and data sources
- Firebase for backend services
- The open-source community for inspiration and tools

## Contact

If you have any questions or suggestions, feel free to open an issue or contact the maintainers. 