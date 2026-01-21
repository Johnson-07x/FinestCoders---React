import { useSelector, useDispatch } from "react-redux";

const Redux = () => {
  // 1. Access the state from the store using useSelector
  const count = useSelector((state) => state.count);

  // 2. Get the dispatch function to send actions to the store
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Counter: {count}</h1>
      
      {/* 3. Dispatch actions on button click */}
      <button onClick={() => dispatch({ type: "increment" })}>
        Increment
      </button>
      
      <button onClick={() => dispatch({ type: "decrement" })} style={{ marginLeft: "10px" }}>
        Decrement
      </button>
    </div>
  );
};

export default Redux;
