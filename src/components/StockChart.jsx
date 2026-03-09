import {
Chart as ChartJS,
LineElement,
CategoryScale,
LinearScale,
PointElement,
Tooltip,
Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
LineElement,
CategoryScale,
LinearScale,
PointElement,
Tooltip,
Legend
);

export default function StockChart({data1,data2,ticker1,ticker2}){

const start1=data1[0]?.price;
const start2=data2[0]?.price;

const chartData={

labels:data1.map(d=>d.date),

datasets:[

{
label:ticker1,
data:data1.map(d=>d.price),
borderColor:"#1a73e8",
borderWidth:2,
pointRadius:0,
pointHoverRadius:6,
tension:0.3
},

{
label:ticker2,
data:data2.map(d=>d.price),
borderColor:"#ea4335",
borderWidth:2,
pointRadius:0,
pointHoverRadius:6,
tension:0.3
}

]

};

const options={

responsive:true,

interaction:{
mode:"index",
intersect:false
},

plugins:{

tooltip:{

callbacks:{

title:(ctx)=>"Date: "+ctx[0].label,

label:(ctx)=>{

const price=ctx.raw;

let startPrice=
ctx.dataset.label===ticker1
?start1
:start2;

const ret=((price-startPrice)/startPrice)*100;

const sign=ret>=0?"+":"";

return `${ctx.dataset.label} : $${price.toFixed(2)} (${sign}${ret.toFixed(2)}%)`;

}

}

}

}

};

return <Line data={chartData} options={options}/>;

}