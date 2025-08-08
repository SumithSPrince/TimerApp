import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { FaPlay, FaPause, FaRedo, FaMoon, FaSun } from 'react-icons/fa';

function App() {
  const [seconds, setSeconds] = useState(() => Number(localStorage.getItem('seconds')) || 0);
  const [isRunning, setIsRunning] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [isCountdown, setIsCountdown] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('seconds', seconds);
  }, [seconds]);

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark' : '';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        isRunning ? pauseTimer() : startTimer();
      }
      if (e.key.toLowerCase() === 'r') resetTimer();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    if (intervalRef.current !== null) return;

    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (isCountdown) {
          if (prev > 0) return prev - 1;
          pauseTimer();
          return 0;
        } else {
          return prev + 1;
        }
      });
    }, 1000);
  };

  const pauseTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
  };

  const resetTimer = () => {
    pauseTimer();
    setSeconds(0);
    setIsCountdown(false);
  };

  const toggleMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const setPresetCountdown = (minutes) => {
    pauseTimer();
    const secs = minutes * 60;
    setSeconds(secs);
    setIsCountdown(true);
  };

  const isComplete = isCountdown && seconds === 0;

  return (
    <div className="container">
      <div className="header">
        <h1 className={`timer-display ${isRunning ? 'running' : ''} ${isComplete ? 'complete' : ''}`}>
          {formatTime(seconds)}
        </h1>
        <button className="theme-toggle" onClick={toggleMode}>
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>

      <div className="preset-buttons">
        <button onClick={() => setPresetCountdown(0.05)}>3 sec</button>
        <button onClick={() => setPresetCountdown(20)}>20 min</button>
        <button onClick={() => setPresetCountdown(30)}>30 min</button>
      </div>

      <div className={`button-group ${isRunning ? 'pulse' : ''}`}>
        <button onClick={startTimer} disabled={isRunning}>
          <FaPlay /> Start
        </button>
        <button onClick={pauseTimer}>
          <FaPause /> Pause
        </button>
        <button onClick={resetTimer}>
          <FaRedo /> Reset
        </button>
      </div>
    </div>
  );
}

export default App;
