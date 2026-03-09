import axios from "axios";

export const fetchStockData = async (ticker, period) => {

  const url =
`https://corsproxy.io/?https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?range=${period}&interval=1d`;

  const res = await axios.get(url);

  const result = res.data.chart.result[0];

  const timestamps = result.timestamp;
  const prices = result.indicators.quote[0].close;

  // original data
  let data = timestamps.map((t,i)=>({
    date:new Date(t*1000),
    price:prices[i]
  }));

  // fill missing dates upto today
  const today = new Date();
  let continuousData = [];
  let prevPrice = data[0].price;

  let curDate = new Date(data[0].date);

  while(curDate <= today){
    // check if data for curDate exists
    const found = data.find(d => d.date.toDateString() === curDate.toDateString());
    if(found){
      prevPrice = found.price;
    }
    continuousData.push({
      date:new Date(curDate),
      price:prevPrice
    });

    // next day
    curDate.setDate(curDate.getDate() + 1);
  }

  return continuousData.map(d=>({
    date:d.date.toLocaleDateString("en-US",{
      year:"numeric",
      month:"short",
      day:"numeric"
    }),
    price:d.price
  }));

};