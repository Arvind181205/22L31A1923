import React, { createContext, useState } from 'react';

export const UrlContext = createContext();

export const UrlProvider = ({ children }) => {
  const [urls, setUrls] = useState([]);

  // Function to add a new URL
  const addUrl = (newUrl) => {
    setUrls((prevUrls) => [...prevUrls, newUrl]);
  };

  // Function to track a click
  const addClick = (shortCode) => {
    setUrls((prevUrls) =>
      prevUrls.map((url) =>
        url.shortCode === shortCode
          ? { ...url, clicks: [...url.clicks, { timestamp: new Date() }] }
          : url
      )
    );
  };

  return (
    <UrlContext.Provider value={{ urls, addUrl, addClick }}>
      {children}
    </UrlContext.Provider>
  );
};