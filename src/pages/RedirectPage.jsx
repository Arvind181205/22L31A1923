import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { UrlContext } from '../context/UrlContext';
import { Box, Typography, CircularProgress } from '@mui/material';

const RedirectPage = () => {
  const { shortCode } = useParams();
  const { urls, addClick } = useContext(UrlContext);
  const [message, setMessage] = useState('Redirecting...');

  useEffect(() => {
    const urlToRedirect = urls.find(url => url.shortCode === shortCode);

    if (urlToRedirect) {
      // Check if the URL is expired
      if (new Date(urlToRedirect.expiresAt) < new Date()) {
        setMessage('This link has expired.');
        return;
      }
      
      // Log the click and redirect
      addClick(shortCode);
      window.location.href = urlToRedirect.originalUrl;
    } else {
      // Set a delay to allow state to potentially load, then show error
      const timer = setTimeout(() => {
         setMessage('URL not found.');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [shortCode, urls, addClick]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '50vh' }}>
      {message === 'Redirecting...' && <CircularProgress />}
      <Typography variant="h5" mt={2}>{message}</Typography>
    </Box>
  );
};

export default RedirectPage;