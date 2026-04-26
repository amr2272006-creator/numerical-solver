function fixedPoint(expr,tol,x){

let body="",root=null;

for(let i=0;i<50;i++){

let gx=f(x,expr);

let error=i?Math.abs((gx-x)/gx)*100:null;

body+=`<tr>
<td>${i}</td>
<td>${x.toFixed(4)}</td>
<td>${gx.toFixed(4)}</td>
<td>${error?error.toFixed(4):"-"}</td>
</tr>`;

if(i && error<=tol){
root=gx;
break;
}

x=gx;
}

return {body,root};
}