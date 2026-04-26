function newton(expr,tol,x){

let body="",root=null;

for(let i=0;i<50;i++){

let fx=f(x,expr);
let dfx=df(x,expr);

let x1=x-fx/dfx;

let error=i?Math.abs((x1-x)/x1)*100:null;

body+=`<tr>
<td>${i}</td>
<td>${x.toFixed(4)}</td>
<td>${fx.toFixed(4)}</td>
<td>${dfx.toFixed(4)}</td>
<td>${x1.toFixed(4)}</td>
<td>${error?error.toFixed(4):"-"}</td>
</tr>`;

if(i && error<=tol){
root=x1;
break;
}

x=x1;
}

return {body,root};
}