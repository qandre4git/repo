import React, { useState } from 'react';
import * as math from 'mathjs';
import '../styles/Calculator.css';

type Mode = 'basic' | 'scientific';

const Calculator: React.FC = () => {
  const [mode, setMode] = useState<Mode>('basic');
  const [expression, setExpression] = useState('');
  const [displayValue, setDisplayValue] = useState('0');

  const clearAll = () => {
    setExpression('');
    setDisplayValue('0');
  };

  const inputDigit = (digit: string) => {
    if (displayValue === '0' || expression.endsWith(')')) {
      setDisplayValue(digit);
    } else {
      setDisplayValue(displayValue + digit);
    }
    setExpression(expression + digit);
  };

  const inputDecimal = () => {
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
      setExpression(expression + '.');
    }
  };

  const inputOperator = (op: string) => {
    // Avoid adding multiple operators in a row, but allow for negative numbers
    const lastChar = expression.slice(-1);
    if (['+', '×', '÷'].includes(lastChar) && op !== '-') {
      setExpression(expression.slice(0, -1) + op);
    } else {
      setExpression(expression + op);
    }
    setDisplayValue('0');
  };

  const handleScientific = (func: string) => {
    setExpression(expression + func + '(');
    setDisplayValue('0');
  };

  const handleParenthesis = (paren: string) => {
    setExpression(expression + paren);
  }

  const handleEquals = () => {
    try {
      // Replace custom operators with standard ones for mathjs
      const finalExpression = expression.replace(/×/g, '*').replace(/÷/g, '/');
      const result = math.evaluate(finalExpression);
      setDisplayValue(String(result));
      setExpression(String(result));
    } catch (error) {
      setDisplayValue('Error');
      setExpression('');
    }
  };

  const toggleMode = () => {
    setMode(mode === 'basic' ? 'scientific' : 'basic');
    clearAll(); // Reset when switching modes
  };

  return (
    <div className={`calculator ${mode}`}>
      <div className="mode-switcher">
        <button onClick={toggleMode}>
          Switch to {mode === 'basic' ? 'Scientific' : 'Basic'}
        </button>
      </div>
      <div className="display">{displayValue}</div>
      <div className="buttons">
        {mode === 'scientific' && (
          <>
            <button className="scientific-op" onClick={() => handleParenthesis('(')}>(</button>
            <button className="scientific-op" onClick={() => handleParenthesis(')')}>)</button>
            <button className="scientific-op" onClick={() => handleScientific('sin')}>sin</button>
            <button className="scientific-op" onClick={() => handleScientific('cos')}>cos</button>
            <button className="scientific-op" onClick={() => handleScientific('tan')}>tan</button>
            <button className="scientific-op" onClick={() => handleScientific('ln')}>ln</button>
            <button className="scientific-op" onClick={() => handleScientific('log10')}>log</button>
            <button className="scientific-op" onClick={() => handleScientific('sqrt')}>√</button>
            <button className="scientific-op" onClick={() => inputOperator('^')}>x^y</button>
            <div className="spacer"></div>
          </>
        )}
        <button onClick={clearAll}>AC</button>
        <button onClick={() => {}}>{/* +/- was complex with old logic, skipping for now */}</button>
        <button onClick={() => {}}>{/* % was complex with old logic, skipping for now */}</button>
        <button className="operator" onClick={() => inputOperator('÷')}>÷</button>

        <button onClick={() => inputDigit('7')}>7</button>
        <button onClick={() => inputDigit('8')}>8</button>
        <button onClick={() => inputDigit('9')}>9</button>
        <button className="operator" onClick={() => inputOperator('×')}>×</button>

        <button onClick={() => inputDigit('4')}>4</button>
        <button onClick={() => inputDigit('5')}>5</button>
        <button onClick={() => inputDigit('6')}>6</button>
        <button className="operator" onClick={() => inputOperator('-')}>-</button>

        <button onClick={() => inputDigit('1')}>1</button>
        <button onClick={() => inputDigit('2')}>2</button>
        <button onClick={() => inputDigit('3')}>3</button>
        <button className="operator" onClick={() => inputOperator('+')}>+</button>

        <button className="zero" onClick={() => inputDigit('0')}>0</button>
        <button onClick={inputDecimal}>.</button>
        <button className="operator" onClick={handleEquals}>=</button>
      </div>
    </div>
  );
};

export default Calculator;
