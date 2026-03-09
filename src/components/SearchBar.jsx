import { useState } from "react";

export default function SearchBar({ onSearch }) {

  const [ticker1,setTicker1] = useState("");
  const [ticker2,setTicker2] = useState("");
  const [investment,setInvestment] = useState(10000);

  const submit=(e)=>{

    e.preventDefault();

    if(!ticker1 || !ticker2){
      alert("Enter both tickers");
      return;
    }

    onSearch(
      ticker1.toUpperCase(),
      ticker2.toUpperCase(),
      investment
    );

  }

  return(

<form onSubmit={submit} style={{marginBottom:"20px"}}>

<input
placeholder="Ticker 1 (VGT)"
value={ticker1}
onChange={(e)=>setTicker1(e.target.value)}
/>

<input
placeholder="Ticker 2 (VOO)"
value={ticker2}
onChange={(e)=>setTicker2(e.target.value)}
style={{marginLeft:"10px"}}
/>

<input
type="number"
value={investment}
onChange={(e)=>setInvestment(e.target.value)}
style={{marginLeft:"10px"}}
/>

<button style={{marginLeft:"10px"}}>
Compare
</button>

</form>

  );

}