export function runMethod(methodFn, expr, tol, inputs){

let result = methodFn(expr, tol, inputs);

return result;
}