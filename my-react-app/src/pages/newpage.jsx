import { use } from "react";
import { useState } from "react";

function Count() {
  const [count, setCount] = useState(0); // Counter state
  const [visible, setVisible] = useState(null); // null means no text initially
  const [element, setElement] = useState(["Apple", "Mango", "Orange"]);

  // Toggle function
  const handleToggle = () => {
    if (visible === null) {
      setVisible(true); // First click → show "I can see you"
    } else {
      setVisible(!visible); // Toggle between true/false
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Count: {count}</h1>

      {/* Counter Buttons */}
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
        Decrease
      </button>

      <br /><br />

      {/* Toggle Button */}
      <button onClick={handleToggle}>Toggle Message</button>

      {/* Conditional Rendering */}
      {visible !== null && (
        <p style={{ fontSize: "20px", marginTop: "10px" }}>
          {visible ? "I can see you" : "I can't see you"}
        </p>
      )}
    </div>
  );
}

export default Count;
