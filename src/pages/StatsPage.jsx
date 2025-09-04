import React, { useContext } from 'react';
import { UrlContext } from '../context/UrlContext';
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography, Button, Box
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const StatsPage = () => {
  const { urls } = useContext(UrlContext);

  if (urls.length === 0) {
    return (
      <Box textAlign="center" mt={5}>
        <Typography variant="h6">No URLs have been shortened yet.</Typography>
        <Button component={RouterLink} to="/" variant="contained" sx={{ mt: 2 }}>
          Shorten a URL
        </Button>
      </Box>
    );
  }

  return (
    <Box mt={4}>
      <Button component={RouterLink} to="/" variant="outlined" sx={{ mb: 2 }}>
        &larr; Back to Shortener
      </Button>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="statistics table">
          <TableHead>
            <TableRow>
              <TableCell>Short Link</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell align="right">Clicks</TableCell>
              <TableCell>Expires At</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {urls.map((url) => (
              <TableRow key={url.id}>
                <TableCell component="th" scope="row">
                  <a href={`/${url.shortCode}`} target="_blank" rel="noopener noreferrer">
                    {`http://localhost:3000/${url.shortCode}`}
                  </a>
                </TableCell>
                <TableCell sx={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {url.originalUrl}
                </TableCell>
                <TableCell align="right">{url.clicks.length}</TableCell>
                <TableCell>{url.expiresAt.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default StatsPage;