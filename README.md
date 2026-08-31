# Random Joke Generator

A fun web application that generates random jokes from external APIs. Built with React and Node.js/Express.

## 🎭 Features

- **Multiple Joke Sources**: Fetch jokes from different APIs
- **Random Joke Generation**: Get a new random joke with a single click
- **Joke Categories**: Filter jokes by category
- **Favorite Jokes**: Save your favorite jokes locally
- **Copy to Clipboard**: Easy sharing of jokes
- **Beautiful UI**: Modern and responsive design
- **Dark Mode**: Toggle between light and dark themes
- **API Caching**: Improve performance with caching

## 🛠️ Tech Stack

### Frontend
- React 18
- Axios (HTTP client)
- Tailwind CSS or Material-UI
- React Router

### Backend
- Node.js
- Express.js
- Axios (API calls)
- Cors middleware

### External APIs
- [JokeAPI](https://jokeapi.dev/)
- [Official Joke API](https://official-joke-api.appspot.com/)
- [Random Useless Facts API](https://uselessfacts.jsoup.com/)

## 📁 Project Structure

```
joke-generator/
├── backend/           # Express server
│   ├── routes/
│   ├── controllers/
│   ├── server.js
│   └── package.json
├── frontend/          # React app
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── docker-compose.yml
└── README.md
```

## 🚀 Quick Start

### Option 1: Docker Compose
```bash
docker-compose up -d
```

### Option 2: Manual Setup

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

## 📖 API Endpoints

### Get Random Joke
```
GET /api/jokes/random

Response:
{
  "type": "single",
  "joke": "Why did the scarecrow win an award? He was outstanding in his field!"
}
```

### Get Jokes by Category
```
GET /api/jokes/category/:category

Response:
{
  "success": true,
  "data": [...]
}
```

### Get All Jokes
```
GET /api/jokes
```

## 🎨 UI Features

- **Joke Display**: Large, readable joke text
- **Copy Button**: Copy joke to clipboard
- **Like/Favorite**: Mark jokes as favorites
- **Share**: Share jokes on social media
- **Categories**: Browse jokes by category
- **Search**: Search through jokes
- **Settings**: Customize behavior and appearance

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Support

For support, please open an issue in the GitHub repository.

---

**Have Fun! 😄**
