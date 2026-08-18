export const tr:string = "Hello, TypeScript!";
export function add(a: number, b: number) {
  const result = a + b;
  const isPositive = result > 0;
  const returnValue="The sum of " + a + " and " + b + " is " + result;
  return { result, isPositive, returnValue};
}
export function yazi(a: string | null, b: string| null) {
  const result = (a || '') +' ' +(b || '');   
  return { result};
}
