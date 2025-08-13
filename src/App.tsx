import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const message = 'I LOVE YOU, BOSSMAMMMM!';
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayed((prev) => prev + message[index]);
      index++;
      if (index >= message.length) {
        clearInterval(interval);
      }
    }, 150); // speed of reveal
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <div className="info">{displayed}</div>
      {Array.from({ length: 20 }).map((_, i) => (
        <span key={i} className="particle" />
      ))}
    </div>
  );
}
