import React, { useState, useEffect } from 'react';
import Finance from 'tvm-financejs';
import '../styles/HP12C.css';

const finance = new Finance();

const HP12C: React.FC = () => {
  const [stack, setStack] = useState<number[]>([0, 0, 0, 0]);
  const [currentInput, setCurrentInput] = useState('0');
  const [isEntering, setIsEntering] = useState(false);
  const [display, setDisplay] = useState('0.00');
  const [tvm, setTvm] = useState({ n: 0, i: 0, pv: 0, pmt: 0, fv: 0 });
  const [fActive, setFActive] = useState(false);
  const [gActive, setGActive] = useState(false);

  useEffect(() => {
    const xRegister = stack[0] ?? 0;
    const valueToShow = isEntering ? currentInput : formatNumber(xRegister);
    setDisplay(valueToShow);
  }, [stack, currentInput, isEntering]);

  const formatNumber = (num: number) => {
    if (isNaN(num)) return "Error";
    return num.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const pushToStack = (value: number) => {
    setStack([value, stack[0], stack[1], stack[2]]);
    setIsEntering(false);
  };

  const handleNumber = (num: string) => {
    if (!isEntering) {
      setIsEntering(true);
      setCurrentInput(num);
    } else {
      if (currentInput.length < 15) {
        setCurrentInput(currentInput === '0' ? num : currentInput + num);
      }
    }
  };

  const handleEnter = () => {
    if (isEntering) {
      pushToStack(parseFloat(currentInput));
    }
  };

  const handleOperator = (op: string) => {
    if (isEntering) {
      handleEnter();
    }
    const [y, x, ...rest] = stack;
    let result = 0;
    switch (op) {
      case '+': result = x + y; break;
      case '-': result = x - y; break;
      case '×': result = x * y; break;
      case '÷': result = x / y; break;
    }
    setStack([result, ...rest]);
  };

  const handleCHS = () => {
    if (isEntering) {
      setCurrentInput(prev => (prev.startsWith('-') ? prev.slice(1) : '-' + prev));
    } else {
      setStack(([x, ...rest]) => [-x, ...rest]);
    }
  };

  const handleCLX = () => {
    if (isEntering) {
      setCurrentInput('0');
      setIsEntering(false);
    } else {
      setStack(([_, ...rest]) => [0, ...rest]);
    }
  };

  const handleTvmKey = (key: 'n' | 'i' | 'pv' | 'pmt' | 'fv') => {
    if (fActive) {
      computeTvm(key);
      setFActive(false);
    } else {
      storeTvm(key);
    }
  };

  const storeTvm = (key: 'n' | 'i' | 'pv' | 'pmt' | 'fv') => {
    const value = isEntering ? parseFloat(currentInput) : stack[0];
    setTvm({ ...tvm, [key]: value });
    if (isEntering) {
      handleEnter();
    }
  };

  const computeTvm = (key: 'n' | 'i' | 'pv' | 'pmt' | 'fv') => {
    let result = 0;
    const rate = tvm.i / 100 / 12; // Assuming annual % rate, converting to monthly decimal
    const nper = tvm.n * 12; // Assuming years for n

    try {
      switch (key) {
        case 'n': result = finance.NPER(rate, tvm.pmt, tvm.pv, tvm.fv, 0) / 12; break;
        case 'i': result = finance.RATE(nper, tvm.pmt, tvm.pv, tvm.fv, 0) * 12 * 100; break;
        case 'pv': result = finance.PV(rate, nper, tvm.pmt, tvm.fv, 0); break;
        case 'pmt': result = finance.PMT(rate, nper, tvm.pv, tvm.fv, 0); break;
        case 'fv': result = finance.FV(rate, nper, tvm.pmt, tvm.pv, 0); break;
      }
      pushToStack(result);
    } catch (e) {
      pushToStack(NaN);
    }
  };

  const activateShift = (key: 'f' | 'g') => {
    if (key === 'f') {
      setFActive(true);
      setGActive(false);
    } else {
      setGActive(true);
      setFActive(false);
    }
  };

  return (
    <div className="hp12c-calculator">
      <div className="hp12c-bezel">
        <div className="hp12c-display-container">
          <div className="hp12c-display">
            <span>{display}</span>
          </div>
        </div>
        <div className="hp12c-logo">
          <span className="hp-logo">hp</span> 12C
        </div>
        <div className="hp12c-keys-grid">
          <button className="hp-key financial" onClick={() => handleTvmKey('n')}><span className="f-label">AMORT</span>n</button>
          <button className="hp-key financial" onClick={() => handleTvmKey('i')}><span className="f-label">INT</span>i</button>
          <button className="hp-key financial" onClick={() => handleTvmKey('pv')}><span className="f-label">NPV</span>PV</button>
          <button className="hp-key financial" onClick={() => handleTvmKey('pmt')}><span className="f-label">RND</span>PMT</button>
          <button className="hp-key financial" onClick={() => handleTvmKey('fv')}><span className="f-label">IRR</span>FV</button>
          <button className="hp-key" onClick={handleCHS}><span className="g-label">PRICE</span>CHS</button>
          <button className="hp-key" onClick={() => handleNumber('7')}><span className="g-label">YTM</span>7</button>
          <button className="hp-key" onClick={() => handleNumber('8')}><span className="g-label">SL</span>8</button>
          <button className="hp-key" onClick={() => handleNumber('9')}><span className="g-label">SOYD</span>9</button>
          <button className="hp-key-op" onClick={() => handleOperator('÷')}><span className="g-label">DB</span>÷</button>
          <button className="hp-key-f" onClick={() => activateShift('f')}>f</button>
          <button className="hp-key-g" onClick={() => activateShift('g')}>g</button>
          <button className="hp-key"><span className="g-label">REG</span>STO</button>
          <button className="hp-key"><span className="g-label">PREFIX</span>RCL</button>
          <button className="hp-key"><span className="f-label"></span>y^x</button>
          <button className="hp-key"><span className="g-label">BOND</span>EEX</button>
          <button className="hp-key" onClick={() => handleNumber('4')}><span className="g-label">DEPRECIATION</span>4</button>
          <button className="hp-key" onClick={() => handleNumber('5')}>5</button>
          <button className="hp-key" onClick={() => handleNumber('6')}>6</button>
          <button className="hp-key-op" onClick={() => handleOperator('×')}>×</button>
          <button className="hp-key-on" onClick={() => { setStack([0,0,0,0]); setCurrentInput('0'); setIsEntering(false); }}>ON</button>
          <button className="hp-key"><span className="f-label"></span>R/S</button>
          <button className="hp-key"><span className="f-label"></span>SST</button>
          <button className="hp-key-enter" onClick={handleEnter}><span className="g-label">FIN</span>ENTER</button>
          <button className="hp-key" onClick={handleCLX}><span className="g-label"></span>CLX</button>
          <button className="hp-key" onClick={() => handleNumber('1')}>1</button>
          <button className="hp-key" onClick={() => handleNumber('2')}>2</button>
          <button className="hp-key" onClick={() => handleNumber('3')}>3</button>
          <button className="hp-key-op" onClick={() => handleOperator('-')}>-</button>
          <button className="hp-key"><span className="g-label"></span>Σ+</button>
          <button className="hp-key" onClick={() => handleNumber('0')}>0</button>
          <button className="hp-key" onClick={() => handleNumber('.')}><span className="g-label"></span>.</button>
          <button className="hp-key-op" onClick={() => handleOperator('+')}>+</button>
        </div>
        <div className="hp-brand">
          HEWLETT-PACKARD
        </div>
      </div>
    </div>
  );
};

export default HP12C;
