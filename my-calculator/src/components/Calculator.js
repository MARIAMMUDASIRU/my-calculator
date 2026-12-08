import { useState } from "react";

function Calculator() {
  const [firstval, setFirtsVal] = useState("");
  const [secondVal, setSecondVal] = useState("");
  const [result, setResult] = useState(null);

  return (
    <>
      <h1>Calculator</h1>
      <h2></h2>
    </>
  );
}

export default Calculator;
