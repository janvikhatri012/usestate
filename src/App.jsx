import React, { useState } from 'react';
function App() {
  const [counter, setCounter] = useState(0);

  const decrement = () => {
    setCounter(counter - 1);
  };
  const increment = () => {
    setCounter(counter + 1);
  };
  const resetcounter = () => {
    setCounter(0)
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh',gap:'10px' }}>

      <button onClick={decrement}>
        -
      </button>
      {counter}
      <button onClick={increment}>
        +
      </button>
      <button onClick={resetcounter}>
        Reset
      </button>
    </div>

  )
}

export default App