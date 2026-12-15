import { useState, useMemo, useCallback } from "react";

import "./App.css";
import Child from "./components/Child";

function calculateTotalSum() {
  let sum = 0;

  for (let i = 0; i < 100000; i++) {
    sum += i;
  }
  return sum;
}
function App() {
  const [count, setCount] = useState(0);

  const value = useMemo(() => {
    return calculateTotalSum();
  }, []);

  // function printHello(){
  //   console.log("hi hello ji");
  // }

  const memoizedPrintHello = useCallback(() => {
   
      console.log("hii hello jii");
    
  }, []);

  let obj = {
    // count,
    printHello: memoizedPrintHello,
  };
  return (
    <div>
      <p>Value : {count}</p>
      <button onClick={() => setCount((p) => p + 1)}>Click</button>
      <p>Total sum :{value}</p>
      <Child {...obj} />
    </div>
  );
}

export default App;
