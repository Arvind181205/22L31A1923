import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ShortenerPage from './pages/ShortenerPage';
import StatsPage from './pages/StatsPage';
import RedirectPage from './pages/RedirectPage';
import { Container, Typography } from '@mui/material'; // For basic layout

function App() {
  return (
    <Container>
      <Typography variant="h3" gutterBottom align="center" mt={4}>
        URL Shortener
      </Typography>
      <Routes>
        <Route path="/" element={<ShortenerPage />} />
        <Route path="/statistics" element={<StatsPage />} />
        <Route path="/:shortCode" element={<RedirectPage />} />
      </Routes>
    </Container>
  );
}

export default App;
