require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Joke Cache
let jokeCache = [];

// Routes

/**
 * Get a random joke from external API
 * Supports multiple API sources
 */
app.get('/api/jokes/random', async (req, res) => {
  try {
    const { source = 'jokeapi' } = req.query;
    let joke;

    if (source === 'official') {
      // Official Joke API
      const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
      joke = {
        setup: response.data.setup,
        delivery: response.data.punchline,
        type: 'twopart',
        source: 'official-joke-api'
      };
    } else {
      // JokeAPI (default)
      const response = await axios.get('https://v2.jokeapi.dev/joke/Any');
      joke = {
        type: response.data.type,
        joke: response.data.joke || `${response.data.setup} ${response.data.delivery}`,
        source: 'jokeapi'
      };
    }

    res.json({ success: true, data: joke });
  } catch (error) {
    console.error('Error fetching joke:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch joke' });
  }
});

/**
 * Get jokes by category
 */
app.get('/api/jokes/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const validCategories = ['general', 'programming', 'knock-knock', 'pun'];

    if (!validCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        error: `Invalid category. Valid categories: ${validCategories.join(', ')}`
      });
    }

    const response = await axios.get(
      `https://v2.jokeapi.dev/joke/${category.charAt(0).toUpperCase() + category.slice(1)}`
    );

    res.json({ success: true, data: response.data });
  } catch (error) {
    console.error('Error fetching jokes by category:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch jokes' });
  }
});

/**
 * Get multiple random jokes
 */
app.get('/api/jokes/batch/:count', async (req, res) => {
  try {
    const count = Math.min(parseInt(req.params.count), 10); // Max 10 jokes
    const jokes = [];

    for (let i = 0; i < count; i++) {
      try {
        const response = await axios.get('https://v2.jokeapi.dev/joke/Any');
        jokes.push(response.data);
      } catch (err) {
        console.error(`Error fetching joke ${i + 1}:`, err.message);
      }
    }

    res.json({ success: true, data: jokes, count: jokes.length });
  } catch (error) {
    console.error('Error fetching batch jokes:', error.message);
    res.status(500).json({ success: false, error: 'Failed to fetch jokes' });
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Joke Generator API is running',
    timestamp: new Date().toISOString()
  });
});

/**
 * Get supported categories
 */
app.get('/api/categories', (req, res) => {
  const categories = ['general', 'programming', 'knock-knock', 'pun', 'spooky', 'christmas'];
  res.json({ success: true, data: categories });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🎭 Joke Generator API running on port ${PORT}`);
  console.log(`📝 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`😄 Get Random Joke: http://localhost:${PORT}/api/jokes/random`);
});
