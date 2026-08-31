import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Paper,
  Button,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Snackbar,
  Alert,
  IconButton,
  Tooltip
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
importFavoriteIcon from '@mui/icons-material/Favorite';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ShareIcon from '@mui/icons-material/Share';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', type: 'success' });
  const [source, setSource] = useState('jokeapi');

  // Fetch random joke
  const fetchJoke = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/api/jokes/random`, {
        params: { source }
      });
      setJoke(response.data.data);
      showSnackbar('New joke loaded! 😄', 'success');
    } catch (error) {
      console.error('Error fetching joke:', error);
      showSnackbar('Failed to load joke. Try again!', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Show snackbar notification
  const showSnackbar = (message, type = 'success') => {
    setSnackbar({ open: true, message, type });
  };

  // Close snackbar
  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Toggle favorite
  const toggleFavorite = () => {
    if (!joke) return;

    const isFavorited = favorites.some(
      (fav) => fav.joke === joke.joke || (fav.setup === joke.setup && fav.delivery === joke.delivery)
    );

    if (isFavorited) {
      setFavorites(favorites.filter(
        (fav) => !(fav.joke === joke.joke || (fav.setup === joke.setup && fav.delivery === joke.delivery))
      ));
      showSnackbar('Removed from favorites', 'info');
    } else {
      setFavorites([...favorites, joke]);
      showSnackbar('Added to favorites! ❤️', 'success');
    }
  };

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Copy to clipboard
  const copyToClipboard = async () => {
    if (!joke) return;

    const jokeText = joke.joke || `${joke.setup}\n${joke.delivery}`;
    try {
      await navigator.clipboard.writeText(jokeText);
      showSnackbar('Copied to clipboard! 📋', 'success');
    } catch (error) {
      showSnackbar('Failed to copy', 'error');
    }
  };

  // Share joke
  const shareJoke = async () => {
    if (!joke) return;

    const jokeText = joke.joke || `${joke.setup}\n${joke.delivery}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: '😄 Random Joke',
          text: jokeText
        });
      } catch (error) {
        console.error('Share error:', error);
      }
    } else {
      copyToClipboard();
    }
  };

  // Check if joke is favorited
  const isFavorited = joke && favorites.some(
    (fav) => fav.joke === joke.joke || (fav.setup === joke.setup && fav.delivery === joke.delivery)
  );

  // Fetch joke on component mount
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ mb: 2 }}>
          😄 Random Joke Generator
        </Typography>
        <Typography variant="h6" color="textSecondary">
          Get a laugh with random jokes from multiple sources
        </Typography>
      </Box>

      {/* Joke Card */}
      {joke && (
        <Card sx={{ mb: 4, p: 3, backgroundColor: '#f5f5f5' }}>
          <CardContent>
            {joke.type === 'twopart' || joke.setup ? (
              <>
                <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
                  {joke.setup || joke.question}
                </Typography>
                <Typography variant="h6" sx={{ color: '#2196F3', fontStyle: 'italic' }}>
                  {joke.delivery || joke.punchline}
                </Typography>
              </>
            ) : (
              <Typography variant="h5" sx={{ textAlign: 'center' }}>
                {joke.joke}
              </Typography>
            )}
          </CardContent>
        </Card>
      )}

      {/* Loading Spinner */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
          <CircularProgress />
        </Box>
      )}

      {/* Action Buttons */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            onClick={fetchJoke}
            disabled={loading}
            sx={{ py: 1.5 }}
          >
            {loading ? 'Loading...' : 'Get New Joke'}
          </Button>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Button
            fullWidth
            variant="outlined"
            color="primary"
            size="large"
            onClick={toggleFavorite}
            disabled={!joke}
            sx={{ py: 1.5 }}
          >
            {isFavorited ? 'Remove from Favorites' : 'Add to Favorites'}
          </Button>
        </Grid>
      </Grid>

      {/* Utility Buttons */}
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mb: 4, flexWrap: 'wrap' }}>
        <Tooltip title="Copy to clipboard">
          <IconButton
            onClick={copyToClipboard}
            disabled={!joke}
            color="primary"
            size="large"
          >
            <ContentCopyIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Share joke">
          <IconButton
            onClick={shareJoke}
            disabled={!joke}
            color="primary"
            size="large"
          >
            <ShareIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Toggle favorite">
          <IconButton
            onClick={toggleFavorite}
            disabled={!joke}
            color="primary"
            size="large"
          >
            {isFavorited ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        </Tooltip>
      </Box>

      {/* Favorites Section */}
      {favorites.length > 0 && (
        <Paper sx={{ p: 3, backgroundColor: '#fff3e0' }}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
            ❤️ Your Favorite Jokes ({favorites.length})
          </Typography>
          <Grid container spacing={2}>
            {favorites.map((fav, index) => (
              <Grid item xs={12} key={index}>
                <Card>
                  <CardContent>
                    <Typography variant="body2" color="textSecondary">
                      {fav.joke || `${fav.setup} - ${fav.delivery}`}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Paper>
      )}

      {/* Snackbar Notification */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.type}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}

export default App;
