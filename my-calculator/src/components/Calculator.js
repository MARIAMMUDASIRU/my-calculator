import { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");
  const [total, setTotal] = useState(0);

  function add() {
    setTotal(total + Number(input));
  }

  function subtract() {
    if (input === "") return;
    setTotal(total - Number(input));
  }

  function multiply() {
    if (input === "") return;
    setTotal(total * Number(input));
  }

  function divide() {
    if (input === "" || Number(input) === 0) return;
    setTotal(total / Number(input));
  }

  function resetInput() {
    setInput("");
  }

  function resetResult() {
    setTotal(0);
  }

  return (
    <div>
      <h1>Simplest Working Calculator</h1>

      <p>{total}</p>

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div>
        <button onClick={add}>Add</button>
        <button onClick={subtract}>Subtract</button>
        <button onClick={multiply}>Multiply</button>
        <button onClick={divide}>Divide</button>
        <button onClick={resetInput}>Reset Input</button>
        <button onClick={resetResult}>Reset Results</button>
      </div>
    </div>
  );
}

export default Calculator;
