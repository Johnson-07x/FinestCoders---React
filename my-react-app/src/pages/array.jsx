import { useState } from "react";

function FruitList() {
  const [element, setElement] = useState(["Apple", "Mango", "Orange"]);

  return (
    <div>
      <h2>Fruits:</h2>
      <ul>
        {element.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default FruitList;
