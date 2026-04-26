function falsePosition(expr,tol,xl,xu){

let body="",root=null,xr,prev;

for(let i=0;i<50;i++){

let fxl=f(xl,expr);
let fxu=f(xu,expr);

xr = xu - (fxu*(xl-xu))/(fxl-fxu);
let fxr=f(xr,expr);

let error=i?Math.abs((xr-prev)/xr)*100:null;

body+=`<tr>
<td>${i}</td>
<td>${xl.toFixed(4)}</td>
<td>${xu.toFixed(4)}</td>
<td>${xr.toFixed(4)}</td>
<td>${fxl.toFixed(4)}</td>
<td>${fxu.toFixed(4)}</td>
<td>${fxr.toFixed(4)}</td>
<td>${error?error.toFixed(4):"-"}</td>
</tr>`;

if(i && error<=tol){
root=xr;
break;
}

if(fxl*fxr<0) xu=xr;
else xl=xr;

prev=xr;
}

return {body,root};
}