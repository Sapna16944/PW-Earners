// import React from 'react'

// function Child() {
//   console.log("child component re-render");
//   return (
//     <div>Child</div>
//   )
// }

// export default Child

import React, { memo } from "react";

const Child = memo(function ({ printHello }) {
  console.log("child re-render");
  return (
    <div>
      Child 
      <br />
        <button onClick={printHello}>print hello in console</button>
    </div>
  );
});
export default Child;
