import "./Counter.css";
import { useState } from "react";

function Counter() {
  var [count, setCount] = useState(0); // here any variable we can store like number,boolean,array,String,Object
  //initially it is undefined

  console.log("Re rendering");

  var increaseCount = () => {
    setCount(count + 1);

    setCount(count + 3);
    setCount(count + 5); //only one time rerender we put 3 times
    console.log(count); //setState is asynch function
  };

  // var increaseCount = () => {
  //   count = count + 1;
  //   console.log(count);
  // };

  return (
    <div className="counter">
      <h2>Counter App</h2>
      <h4 style={{ color: "green", padding: "10px" }}>
        Counter value is: {count}
      </h4>
      <button onClick={increaseCount}>incCount</button>
    </div>
  );
}

export default Counter;
