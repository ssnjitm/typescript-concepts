// ==========Union Types in TypeScript=============

// A Union type allows a variable to hold more than one possible type.

// 👉 Syntax
// let value: number | string;


// This means value can be either a number or a string.

// ✅ Example
// let id: number | string;
// id = 101;
// id = "EMP101";


// ==================The any Type=============

// any disables TypeScript’s type checking.
// It means “accept anything”.

// 👉 Syntax
// let data: any;


// After this, data can be anything:

// data = 10;
// data = "Nepal";
// data = true;
// data = { x: 10 };

// ❗ Why any is Dangerous

// any removes all protection TypeScript gives you.

// Example:

// let item: any = "Hello";
// item.toFixed(2);  // ❌ Error at runtime, but TS won't warn you


// TypeScript will not complain, but the app will crash at runtime.

let subs: number |string ="1M";

let apiRequestStatus:"pending " | "success" | "error";

// apiRequestStatus ="done" //error 

let airlineSeat : 'aisle' | 'middle' | 'window';

airlineSeat = "middle" //TAP Ctrl+Space to see options

const orders =['12','20','28','42']

let currentOrder; //here by default any type

for(let order of orders){
    if(order ==='28'){
        currentOrder=order;
        break
    }
}

currentOrder =42
console.log(currentOrder)