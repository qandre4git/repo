import React, { useState } from 'react';
import Calculator from './components/Calculator';
import HP12C from './components/HP12C';
import './styles/App.css';

type CalculatorType = 'standard' | 'financial';

function App() {
  const [calculatorType, setCalculatorType] = useState<CalculatorType>('standard');

  return (
    <div className="App">
      <div className="app-mode-switcher">
        <button
          onClick={() => setCalculatorType('standard')}
          className={calculatorType === 'standard' ? 'active' : ''}
        >
          Standard / Scientific
        </button>
        <button
          onClick={() => setCalculatorType('financial')}
          className={calculatorType === 'financial' ? 'active' : ''}
        >
          Financial (HP-12C)
        </button>
      </div>

      {calculatorType === 'standard' ? <Calculator /> : <HP12C />}
    </div>
  );
}

export default App;
