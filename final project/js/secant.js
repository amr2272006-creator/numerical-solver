function secant(expr,tol,x0,x1){

let body="",root=null;

for(let i=0;i<50;i++){

let f0=f(x0,expr);
let f1=f(x1,expr);

let x2 = x1 - (f1*(x0-x1))/(f0-f1);

let error=i?Math.abs((x1-x0)/x1)*100:null;

body+=`<tr>
<td>${i}</td>
<td>${x0.toFixed(4)}</td>
<td>${x1.toFixed(4)}</td>
<td>${f1.toFixed(4)}</td>
<td>${x2.toFixed(4)}</td>
<td>${error?error.toFixed(4):"-"}</td>
</tr>`;

if(i && error<=tol){
root=x2;
break;
}

x0=x1;
x1=x2;
}

return {body,root};
}