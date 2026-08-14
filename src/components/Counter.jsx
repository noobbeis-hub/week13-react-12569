import {useState} from "react";

function Counter () {
  const [count, setCount] = useState(0);

  const buttonStyle = {
    padding: "8px 16px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold"
  };

  return (
    <div>
      <div style={{fontSize: "30px", fontWeight: "bold"}}>Counter</div>
      <h2>จำนวนปัจจุบัน: {count}</h2>

      <button
        onClick={() => setCount(count - 1)}
        style={{
          ...buttonStyle,
          backgroundColor: "#dc3545"
        }}
      >
        ลดลง (-)
      </button>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          ...buttonStyle,
          backgroundColor: "#28a745"
        }}
      >
        เพิ่มขึ้น (+)
      </button>

      <button
        onClick={() => setCount(0)}
        style={{
          ...buttonStyle,
          padding: "6px 12px",
          fontSize: "12px",
          borderRadius: "4px",
          backgroundColor: "#007bff"
        }}
      >
        รีเซ็ต
      </button>
    </div>
  );
}

export default Counter;