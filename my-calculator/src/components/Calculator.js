import { useState } from "react";

function Calculator() {
  const [firstVal, setFirtsVal] = useState("");
  const [secondVal, setSecondVal] = useState("");
  const [result, setResult] = useState(null);

  return (
    <div>
      <h1>Calculator</h1>
      <input
        type="number"
        placeholder="Enter first number"
        value={firstVal}
        onChange={(e) => setFirtsVal(e.target.value)}
      />
      <input
        type="number"
        placeholder="Enter second number"
        value={secondVal}
        onChange={(e) => setSecondVal(e.target.value)}
      />
    </div>
  );
}

export default Calculator;
