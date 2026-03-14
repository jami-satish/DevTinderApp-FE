import { useContext, useReducer, useState } from "react";
import cartContext from "../contexts/cartContext";

const Example = () => {
  // const [count, setCount] = useState(0);
  // return (
  //   <>
  //     <>Count: {count}</>
  //     <div>
  //       <button
  //         id="increment"
  //         className="text-2xl"
  //         onClick={() => {
  //           setCount(count + 1);
  //         }}
  //       >
  //         Increment
  //       </button>
  //     </div>

  //     <div>
  //       <button
  //         id="decrement"
  //         className="text-2xl"
  //         onClick={() => setCount(count - 1)}
  //       >
  //         Decrement
  //       </button>
  //     </div>

  //     <div>
  //       <button id="reset" className="text-2xl" onClick={() => setCount(0)}>
  //         Reset
  //       </button>
  //     </div>
  //   </>
  // );

  function reducer(state, action) {
    switch (action.type) {
      case "increment":
        return { count: state.count + 1 };
      case "decrement":
        return { count: state.count - 1 };
      case "reset":
        return { count: 0 };
      default:
        throw new Error();
    }
  }

  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <>
      count: {state.count}
      <div>
        <button onClick={() => dispatch({ type: "increment" })}>
          Increment
        </button>
      </div>
      <div>
        <button onClick={() => dispatch({ type: "decrement" })}>
          Decrement
        </button>
      </div>
      <div>
        <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
      </div>
    </>
  );
};

export default Example;
