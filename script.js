let students = JSON.parse(localStorage.getItem("students")) || [];

let chart;

function login(){

let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user==="teacher" && pass==="1234"){

document.getElementById("loginPage").style.display="none";
document.getElementById("app").style.display="block";

renderTable();
createChart();

}
else{

document.getElementById("loginMsg").innerText="Invalid Login";

}

}

function saveData(){

localStorage.setItem("students",JSON.stringify(students));

}

function addStudent(){

let name=document.getElementById("studentName").value;

if(name===""){

alert("Enter student name");
return;

}

students.push({

name:name,
present:0,
absent:0

});

saveData();

renderTable();
updateChart();

document.getElementById("studentName").value="";

}

function markPresent(index){

students[index].present++;

saveData();

renderTable();
updateChart();

}

function markAbsent(index){

students[index].absent++;

saveData();

renderTable();
updateChart();

}

function calculatePercentage(student){

let total = student.present + student.absent;

if(total===0) return 0;

return Math.round((student.present/total)*100);

}

function renderTable(){

let table=document.getElementById("studentTable");

table.innerHTML="";

students.forEach((student,index)=>{

let row=table.insertRow();

row.innerHTML=`

<td>${student.name}</td>

<td><button onclick="markPresent(${index})">Present</button></td>

<td><button onclick="markAbsent(${index})">Absent</button></td>

<td>${calculatePercentage(student)}%</td>

`;

});

}

function createChart(){

let ctx=document.getElementById("attendanceChart");

chart=new Chart(ctx,{

type:'bar',

data:{

labels:students.map(s=>s.name),

datasets:[{

label:'Attendance %',

data:students.map(s=>calculatePercentage(s)),

backgroundColor:'blue'

}]

},

options:{

scales:{

y:{beginAtZero:true,max:100}

}

}

});

}

function updateChart(){

if(chart){

chart.data.labels=students.map(s=>s.name);

chart.data.datasets[0].data=students.map(s=>calculatePercentage(s));

chart.update();

}

}