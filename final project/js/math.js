function f(x,expr){
expr = expr
.replace(/\^/g,"**")
.replace(/sqrt/g,"Math.sqrt");

return eval(expr.replace(/x/g,`(${x})`));
}

function df(x,expr){
let h=1e-6;
return (f(x+h,expr)-f(x-h,expr))/(2*h);
}