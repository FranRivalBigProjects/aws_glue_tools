function calc(){
let data=parseFloat(document.getElementById('a').value)||0;
let dpu=parseFloat(document.getElementById('b').value)||0;
let time=parseFloat(document.getElementById('c').value)||0;

// simplified model
let cost = dpu * (time/60) * 0.44;
let durationScore = data / (time || 1);

let level = cost < 20 ? "Low ETL cost ✅" :
            cost < 100 ? "Moderate cost ⚖️" :
            "High ETL cost ⚠️";

let insights = "";
if(data > 500) insights += "Large dataset. Optimize partitions.<br>";
if(time > 60) insights += "Long jobs. Optimize transformations.<br>";
if(dpu > 10) insights += "High compute usage. Optimize resources.<br>";

document.getElementById('result').innerHTML =
"Total Cost: $" + cost.toFixed(2) + "<br><br>" +
"Processing Speed Score: " + durationScore.toFixed(2) + "<br><br>" +
level + "<br><br>" + insights;
}
