type ChaiOrder ={ 
    type:string;
    sugar:number;
    strong:boolean;
}


function makeChai(order:ChaiOrder){
console.log(order);
}

function serveChai(order:ChaiOrder){
    console.log(order);

}

interface TeaReceipe {
    water:number;
    milk:number;

}

class MasalaChai implements TeaReceipe{
water=100;
milk=50;
}

interface CupSize{
    size:"small" | "medium" | "large";
} 

class Chai implements CupSize{
    size:"small" | "large" = "large";
}


//another error
// type Response ={
//     ok:true
// } | {ok:false};


// class myRes implements Response{
//     ok: boolean=true;
// }

//union type

type TeaType = "green" | "black" | "herbal";

function orderChai(t:TeaType){
    console.log(t);
}

//intersection type

type BaseChai ={tealeaves:string; }
type Extra = {sugar:boolean; milk:boolean; }
type FullChai = BaseChai & Extra;

const cup:FullChai={tealeaves:"assam", sugar:true, milk:true};


//readonly ma kasari bachauxa 

type config={
    readonly host:string;
    readonly port:number;
}
//ek choti declear garna chai parxa 
const scfg: config={host:"localhost", port:8080};

// scfg.host="sanjeet"; //error readonly vako karanle





// ==================1️⃣ What is interface?=====================

// An interface is used to define the structure of an object.
// It’s mainly used for object shapes and class contracts.

// Example
// interface User {
//   id: number;
//   name: string;
//   email: string;
// }

// Usage
// const user: User = {
//   id: 1,
//   name: "Sanjeet",
//   email: "sanjeet@gmail.com"
// };

// Interface with function
// interface Login {
//   (username: string, password: string): boolean;
// }

// const login: Login = (u, p) => u === "admin" && p === "123";

// Interface with class
// interface Person {
//   name: string;
//   age: number;
//   greet(): void;
// }

// class Student implements Person {
//   constructor(public name: string, public age: number) {}

//   greet() {
//     console.log(`Hello, I am ${this.name}`);
//   }
// }

// 2️⃣ What is type?

// A type alias is more flexible.
// It can define:

// Objects

// Union types

// Intersection types

// Primitives

// Tuples

// Function types

// Example (object)
// type User = {
//   id: number;
//   name: string;
//   email: string;
// };

// Union type
// type Status = "loading" | "success" | "error";

// Function type
// type Login = (username: string, password: string) => boolean;

// Tuple
// type Coordinate = [number, number];