//function ki data aauxa ki aaudaina ani aayepaxi ki process garera 
//return garxa wa gardaina 

function makeChai(type:string, sugar:number, strong:boolean):void | string{
 console.log(`Making a ${type} chai with ${sugar} spoons of sugar. Strong: ${strong}`);   
}

makeChai("Masala",2,true);

//return type 
function getChaiPrice():number{
    return 50;
}

function makeOrder(order:string){
    if (order){
        return null;
    }
    return order
}

//void here give nothing data 
function logChai():void{
    console.log("Chai is ready!");
}

//default parameter
// function orderChai(type?:string){

// }

//default parameter explicitly
function orderChai(type:string="Masala"){

}

function createChai(order:{
    type:string;
    sugar:number;
    size:"small" | "medium" | "large";
}):number

{
return 1;
}



// =====================Functions in TypeScript===============

// TypeScript functions are similar to JavaScript functions but with types, which make your code safer and more predictable.

// 1. Function Declaration (with types)
// function add(a: number, b: number): number {
//   return a + b;
// }


// a: number, b: number → parameter types

// : number → return type

// 2. Function Expression
// const multiply = function (a: number, b: number): number {
//   return a * b;
// };

// 3. Arrow Function
// const divide = (a: number, b: number): number => {
//   return a / b;
// };


// Short version:

// const square = (n: number): number => n * n;

// 4. Optional Parameters

// Use ? to make parameters optional.

// function greet(name: string, age?: number): string {
//   return age ? `Hello ${name}, age ${age}` : `Hello ${name}`;
// }


// ⚠️ Optional parameters must come after required ones.

// 5. Default Parameters
// function power(base: number, exponent: number = 2): number {
//   return Math.pow(base, exponent);
// }

// 6. Rest Parameters

// Used when the number of arguments is unknown.

// function sum(...numbers: number[]): number {
//   return numbers.reduce((total, n) => total + n, 0);
// }

// 7. Function Return Types
// void
// function logMessage(msg: string): void {
//   console.log(msg);
// }

// never

// Used when a function never returns.

// function throwError(message: string): never {
//   throw new Error(message);
// }

// 8. Function Type

// You can define the type of a function.

// let operation: (a: number, b: number) => number;

// operation = (x, y) => x + y;

// 9. Type Alias for Functions
// type MathOperation = (a: number, b: number) => number;

// const subtract: MathOperation = (a, b) => a - b;

// 10. Function Overloading

// Same function name, different parameter types.

// function combine(a: string, b: string): string;
// function combine(a: number, b: number): number;

// function combine(a: any, b: any) {
//   return a + b;
// }

// 11. Callback Functions
// function process(
//   value: number,
//   callback: (n: number) => number
// ): number {
//   return callback(value);
// }

// process(5, (n) => n * 2);

// 12. Async Functions
// async function fetchData(): Promise<string> {
//   return "Data loaded";
// }