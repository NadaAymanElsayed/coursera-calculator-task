import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState(""); 
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const calculateResult = () => {
    try {
      setResult(eval(input)); 
    } catch {
      setResult("Error");
    }
  };

  const clear = () => {
    setInput("");
    setResult("");
  };

  return (
    <div className="calculator">
      <h1>React Calculator</h1>
      <div className="display">
        <div className="input">{input}</div>
        <div className="result">{result}</div>
      </div>

      <div className="buttons">
        {[1,2,3,4,5,6,7,8,9,0].map((num) => (
          <button key={num} onClick={() => handleClick(num.toString())}>{num}</button>
        ))}

        {["+", "-", "*", "/"].map((op) => (
          <button key={op} onClick={() => handleClick(op)}>{op}</button>
        ))}

        <button onClick={calculateResult}>=</button>
        <button onClick={clear}>C</button>
      </div>
    </div>
  );
}

export default App;

