import React, { useState, useContext } from 'react';
import { Box, TextField, Button, Typography, Paper } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { UrlContext } from '../context/UrlContext';
import { generateShortCode } from '../utils/shortcode'; // Assuming you created this utility

const ShortenerPage = () => {
  const [longUrl, setLongUrl] = useState('');
  const [error, setError] = useState('');
  const [lastShortenedUrl, setLastShortenedUrl] = useState(null);
  const { urls, addUrl } = useContext(UrlContext);

  // Simple URL validation regex
  const urlRegex = /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLastShortenedUrl(null);

    // 1. Validate Input
    if (!longUrl || !urlRegex.test(longUrl)) {
      setError('Please enter a valid URL.');
      return;
    }

    // 2. Generate a unique shortcode
    let newShortCode;
    do {
      newShortCode = generateShortCode();
    } while (urls.some(url => url.shortCode === newShortCode)); // Ensures uniqueness

    // 3. Create the new URL object
    const newUrlObject = {
      id: new Date().getTime(), // Simple unique ID
      shortCode: newShortCode,
      originalUrl: longUrl,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 30 * 60 * 1000), // Default 30 mins
      clicks: [],
    };

    // 4. Add to global state and clear form
    addUrl(newUrlObject);
    setLastShortenedUrl(newUrlObject);
    setLongUrl('');
  };

  return (
    <Paper elevation={3} sx={{ padding: 4, marginTop: 4 }}>
      <Typography variant="h5" component="h1" gutterBottom>
        Create a Short Link
      </Typography>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Enter your long URL here"
          variant="outlined"
          fullWidth
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          error={!!error}
          helperText={error}
          margin="normal"
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
          <Button type="submit" variant="contained" color="primary" size="large">
            Shorten
          </Button>
          <Button component={RouterLink} to="/statistics" variant="text">
            View Statistics
          </Button>
        </Box>
      </Box>

      {lastShortenedUrl && (
        <Box mt={4} p={2} sx={{ border: '1px solid lightgray', borderRadius: '4px' }}>
          <Typography variant="h6">Link Created!</Typography>
          <Typography>
            Short Link: <a href={`/${lastShortenedUrl.shortCode}`} target="_blank" rel="noopener noreferrer">
              {`http://localhost:3000/${lastShortenedUrl.shortCode}`}
            </a>
          </Typography>
           <Typography variant="body2" color="textSecondary">
            Expires: {lastShortenedUrl.expiresAt.toLocaleString()}
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default ShortenerPage;