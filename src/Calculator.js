import { useState } from "react";
import "./Calculator.css"; // import CSS file

export default function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => setInput(input + value);
  const clear = () => setInput("");
  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="app-container">
      <div className="calculator">
        <input value={input} readOnly className="calculator-display" />
        <div className="calculator-buttons">
          <button className="btn clear" onClick={clear}>C</button>
          <button className="btn operator" onClick={() => handleClick("%")}>%</button>
          <button className="btn operator" onClick={() => handleClick("/")}>÷</button>
          <button className="btn operator" onClick={() => handleClick("*")}>×</button>

          <button className="btn" onClick={() => handleClick("7")}>7</button>
          <button className="btn" onClick={() => handleClick("8")}>8</button>
          <button className="btn" onClick={() => handleClick("9")}>9</button>
          <button className="btn operator" onClick={() => handleClick("-")}>−</button>

          <button className="btn" onClick={() => handleClick("4")}>4</button>
          <button className="btn" onClick={() => handleClick("5")}>5</button>
          <button className="btn" onClick={() => handleClick("6")}>6</button>
          <button className="btn operator" onClick={() => handleClick("+")}>+</button>

          <button className="btn" onClick={() => handleClick("1")}>1</button>
          <button className="btn" onClick={() => handleClick("2")}>2</button>
          <button className="btn" onClick={() => handleClick("3")}>3</button>
          <button className="btn equal" onClick={calculate}>=</button>

          <button className="btn zero" onClick={() => handleClick("0")}>0</button>
          <button className="btn" onClick={() => handleClick(".")}>.</button>
        </div>
      </div>
    </div>
  );
}
