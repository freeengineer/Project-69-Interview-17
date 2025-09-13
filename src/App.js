import React, { useState, useEffect } from "react";
import "./styles.css";

function App() {
  const unlockedScreen = () => (
    <div className="unlocked-message">Login oldunuz.</div>
  );

  return (
    <CombinationLock combination={[1, 2, 3, 4]} NextScreen={unlockedScreen} />
  );
}

const CombinationLock = ({ combination, NextScreen }) => {
  // KODUNUZ BURAYA GELECEK
  const combstr = combination.map(String);
  const [entered, setEntered] = useState([]);
  const [unlock, setUnlock] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (entered.length === 4) {
      const isMatch = entered.every((a, b) => a === combstr[b]);
      if (isMatch) {
        setUnlock(true);
      } else {
        setError(true);
        setTimeout(() => {
          setError(false);
          setEntered([]);
        }, 1500);
      }
    }
  }, [entered, combstr]);

  const digit = (a) => {
    if (unlock || entered.length >= 4) return;
    setEntered((pre) => [...pre, String(a)]);
  };

  if (unlock) {
    return <NextScreen />;
  }

  return (
    <div className="lock-container">
      <div className={`display-box ${error ? "error" : ""}`}>
        {entered.join("")}
      </div>

      <div className="keypad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <button key={n} onClick={() => digit(n)} className="key">
            {n}
          </button>
        ))}
      </div>

      <div className="keypad-zero">
        <button onClick={() => digit(0)} className="key">
          0
        </button>
      </div>

      {error && (
        <div className="error-message">
          Yanlış kombinasyon! <br /> Tekrar Deneyin
        </div>
      )}
    </div>
  );
};

export default App;
