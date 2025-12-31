//type assertion with unknown and never types
let response:any=42;
let numericLength:number= (response as string).length;

type Book ={
    name:string;
}

let bookString ='{"name":"TypeScript Basics"}';
let bookObject:Book= JSON.parse(bookString) as Book;// as book rakhena vane tala . rakhe pani kai suggestion aaudaina
console.log(`Book Name: ${bookObject.name}`);

const inputElement =document.getElementById('user-input') as HTMLInputElement; // as HTMLInputElement nagareko vane tala .value ma kei suggestion aaudaina
inputElement.value='Hello, TypeScript!';
console.log(`Input Value: ${inputElement.value}`);


//===unknown======

let value:any

value="chai";
value=[1,2,3];
value.toUppercase();// any type le kei problem gardaina
//but 
let newValue:unknown;
newValue="chai";
newValue=[1,2,3];
//newValue.toUppercase();// unknown type le kei pani garna dinaina
if(typeof newValue ==='string'){
    console.log(newValue.toUpperCase());//type guard use gareko le aba yo huncha
}

//===try catch ======
try {

    
} catch (error:any) {
    console.log(error.message);// error lai any type ma declare gareko le message access garna milcha
    //but
    if(error instanceof Error){
        console.log(error.message);// error lai Error class ko instance ho ki hoina bhanera check garepachi message access garna milcha
    }
}

const data:unknown="chai aur code";
const strData:string=data as string;// unknown lai string ma assert gareko

//=======never type====         

// type Role= 'admin' | 'user';
type Role= 'admin' | 'user' | 'superadmin'; // yo paxi add garna parne huna sakxa so 

function redirectBasedOnRole(role:Role) : void {
if(role ==='admin'){
    console.log("Redirect to admin dashboard");
    return;
}
if(role ==='user'){
    console.log("Redirect to user homepage");
    return;     
}
role; // yaha role ko type never huncha kina ki sabai case handle gareko ho check with hover on it
//new rakhe paxi hover garda aba arko jun xa tyo type hunxa yo

}

function neverReturn():never{
    while(true){
        console.log("This function never returns");
    }
}
//==========================================================================================

// ====================Type Assertion======================

// Type assertion means you tell TypeScript what type a value should be, even if TS cannot figure it out.

// Think of it like:
// “Trust me, I know what I’m doing.”

// ✔ Example:
// let response: any = "TypeScript";

// let length = (response as string).length;

// Where it's useful:

// Handling any or unknown

// Working with DOM elements

// Working with API data

// ✔ DOM example:
// const input = document.getElementById("name") as HTMLInputElement;

// console.log(input.value);

// ⭐ 2. unknown Type

// unknown means:
// ✔ You can store anything inside
// ❌ But you can’t use it until you check its type

// It is safer than any.

// ✔ Example:
// let userInput: unknown = "hello";

// userInput.toUpperCase(); // ❌ Error


// We must check first:

// if (typeof userInput === "string") {
//   console.log(userInput.toUpperCase());
// }

// Why use unknown?

// When receiving data from unknown sources

// To force type-safety

// To avoid bugs caused by any

// ⭐ 3. never Type

// never means:
// ➡️ The code will never produce a value
// ➡️ Something impossible happens

// Three cases where never appears:
// Case 1: Function that always throws
// function crash(): never {
//   throw new Error("Something went wrong");
// }

// Case 2: Infinite loop
// function endless(): never {
//   while (true) {}
// }

// Case 3: Impossible cases (exhaustive checking)
// type Status = "success" | "error";

// function handle(status: Status) {
//   switch (status) {
//     case "success":
//       return "Done";
//     case "error":
//       return "Failed";
//     default:
//       const neverValue: never = status; // ensures all cases handled
//   }
// }


// This helps TypeScript catch errors when you add a new status later.