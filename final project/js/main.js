let method="";

function start(m){
method=m;

document.getElementById("menu").classList.add("hidden");
document.getElementById("solver").classList.remove("hidden");

let inputs="",head="";

if(m=="bisection"||m=="false"){
inputs=`
<input id="func" placeholder="f(x)">
<input id="xl" placeholder="xl">
<input id="xu" placeholder="xu">
<input id="err" placeholder="error %">`;

head=`<tr><th>i</th><th>xl</th><th>xu</th><th>xr</th><th>f(xl)</th><th>f(xu)</th><th>f(xr)</th><th>error%</th></tr>`;
}

if(m=="newton"){
inputs=`
<input id="func">
<input id="x0">
<input id="err">`;

head=`<tr><th>i</th><th>x</th><th>f(x)</th><th>f'(x)</th><th>x1</th><th>error%</th></tr>`;
}

if(m=="secant"){
inputs=`
<input id="func">
<input id="x0">
<input id="x1">
<input id="err">`;

head=`<tr><th>i</th><th>x0</th><th>x1</th><th>f(x1)</th><th>x2</th><th>error%</th></tr>`;
}

if(m=="fixed"){
inputs=`
<input id="func">
<input id="x0">
<input id="err">`;

head=`<tr><th>i</th><th>x</th><th>g(x)</th><th>error%</th></tr>`;
}

document.getElementById("inputs").innerHTML=inputs;
document.getElementById("thead").innerHTML=head;
document.getElementById("tbody").innerHTML="";
document.getElementById("final").innerText="";
}

function solve(){

let expr=document.getElementById("func").value;
let tol=+document.getElementById("err").value;

let res;

if(method=="bisection")res=bisection(expr,tol,+xl.value,+xu.value);
if(method=="false")res=falsePosition(expr,tol,+xl.value,+xu.value);
if(method=="newton")res=newton(expr,tol,+x0.value);
if(method=="secant")res=secant(expr,tol,+x0.value,+x1.value);
if(method=="fixed")res=fixedPoint(expr,tol,+x0.value);

document.getElementById("tbody").innerHTML=res.body;
document.getElementById("final").innerText="Root ≈ "+res.root?.toFixed(6);
}

function back(){
document.getElementById("menu").classList.remove("hidden");
document.getElementById("solver").classList.add("hidden");
}