import { useState, useEffect } from "react";
import axios from "axios";
import "./Calculator.css"; // we'll add this file next

const API_BASE = "https://localhost:7261/api/Calc";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [op, setOp] = useState(null);
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState([]);
  const [isSecond, setIsSecond] = useState(false);

  // Load history when the component mounts
  useEffect(() => {
    loadHistory();
  }, []);

  const press = (value) => {
    if (!isSecond) {
      setNum1((prev) => {
        const val = prev + value;
        setDisplay(val);
        return val;
      });
    } else {
      setNum2((prev) => {
        const val = prev + value;
        setDisplay(val);
        return val;
      });
    }
  };

  const handleOp = (selectedOp) => {
    if (!num1) return;
    setOp(selectedOp);
    setIsSecond(true);
  };

  const clearDisplay = () => {
    setNum1("");
    setNum2("");
    setOp(null);
    setDisplay("0");
    setIsSecond(false);
  };

  const calculate = async () => {
    if (!num1 || !num2 || !op) return;
    try {
      const response = await axios.get(`${API_BASE}/calculate`, {
        params: { num1, num2, op },
      });
      const result = response.data.result ?? response.data;
      setDisplay(result);
      setNum1(result.toString());
      setNum2("");
      setOp(null);
      setIsSecond(false);
      loadHistory();
    } catch (error) {
      console.error("Calculation error:", error);
    }
  };

  const loadHistory = async () => {
    try {
      const response = await axios.get(`${API_BASE}/history`);
      setHistory(response.data.reverse());
    } catch (error) {
      console.error("History error:", error);
    }
  };

  const symbol = (op) => {
    switch (op) {
      case "add":
        return "+";
      case "sub":
        return "−";
      case "mul":
        return "×";
      case "div":
        return "÷";
      default:
        return "";
    }
  };

  return (
    <div className="calculator">
      <div className="title">Web Calculator</div>
      <div id="display" className="display">{display}</div>

      <div className="buttons">
        {["7", "8", "9"].map((n) => (
          <button key={n} onClick={() => press(n)}>{n}</button>
        ))}
        <button className="operator" onClick={() => handleOp("div")}>÷</button>

        {["4", "5", "6"].map((n) => (
          <button key={n} onClick={() => press(n)}>{n}</button>
        ))}
        <button className="operator" onClick={() => handleOp("mul")}>×</button>

        {["1", "2", "3"].map((n) => (
          <button key={n} onClick={() => press(n)}>{n}</button>
        ))}
        <button className="operator" onClick={() => handleOp("sub")}>−</button>

        <button onClick={() => press("0")}>0</button>
        <button className="clear" onClick={clearDisplay}>C</button>
        <button className="equals" onClick={calculate}>=</button>
        <button className="operator" onClick={() => handleOp("add")}>+</button>
      </div>

      <div className="history">
        <h3>History</h3>
        <div id="historyList">
          {history.map((item, i) => (
            <div key={i} className="history-entry">
              {item.num1} {symbol(item.operation)} {item.num2} = {item.result}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Calculator;
