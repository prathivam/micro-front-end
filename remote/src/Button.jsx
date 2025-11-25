import React, { useState } from "react";
import './Button.css';

const Button = () => {
  const [counter, setCounter] = useState(0);
  return (
    <div>
      <button
        className="shared-btn"
        onClick={() => setCounter((val) => val + 1)}
      >
        Click me: {counter}{" "}
      </button>
    </div>
  );
};

export default Button;
