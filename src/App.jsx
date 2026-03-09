import { useState } from "react";
import SearchBar from "./components/SearchBar";
import StockChart from "./components/StockChart";
import { fetchStockData } from "./services/stockApi";

function App() {
  const [data1, setData1] = useState([]);
  const [data2, setData2] = useState([]);

  const [ticker1, setTicker1] = useState("");
  const [ticker2, setTicker2] = useState("");

  const [investment, setInvestment] = useState(10000);
  const [period, setPeriod] = useState("1y");

  const handleSearch = async (t1, t2, inv) => {
    setTicker1(t1);
    setTicker2(t2);
    setInvestment(inv);

    const s1 = await fetchStockData(t1, period);
    const s2 = await fetchStockData(t2, period);

    setData1(s1);
    setData2(s2);
  };

  const calculateReturn = (data) => {
    if (!data || data.length === 0) return null;
    const start = data[0].price;
    const end = data[data.length - 1].price;
    const percent = ((end - start) / start) * 100;
    const value = investment * (end / start);
    return { percent: percent.toFixed(2), value: value.toFixed(2) };
  };

  const result1 = calculateReturn(data1);
  const result2 = calculateReturn(data2);

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "auto",
        padding: "24px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "24px" }}>
        Google Finance Comparison
      </h1>

      {/* Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            marginRight: "10px",
          }}
        >
          <option value="1y">1 Year</option>
          <option value="3y">3 Years</option>
          <option value="5y">5 Years</option>
          <option value="10y">10 Years</option>
          <option value="15y">15 Years</option>
          <option value="20y">20 Years</option>
        </select>

        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Chart */}
      {data1.length > 0 && data2.length > 0 && (
        <StockChart
          data1={data1}
          data2={data2}
          ticker1={ticker1}
          ticker2={ticker2}
          investment={investment}
        />
      )}

      {/* Result Cards */}
      {result1 && result2 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginTop: "24px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              padding: "16px 24px",
              border: "1px solid #1a73e8",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              minWidth: "200px",
            }}
          >
            <h3>{ticker1}</h3>
            <p style={{ fontSize: "18px" }}>Return: {result1.percent}%</p>
            <p style={{ fontSize: "16px" }}>Value: ${result1.value}</p>
          </div>

          <div
            style={{
              padding: "16px 24px",
              border: "1px solid #ea4335",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              minWidth: "200px",
            }}
          >
            <h3>{ticker2}</h3>
            <p style={{ fontSize: "18px" }}>Return: {result2.percent}%</p>
            <p style={{ fontSize: "16px" }}>Value: ${result2.value}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;