const chai ={
    name:"Masala Chai",
    price:50,
    isHot:true

}



// {
//     name:"Green Tea";
//     price:40;
//     isHot:false;
// }


// declearing object type 

let tea :{
name:string;
price:number;
isHot:boolean;
}

tea={
    name:"Green Tea",
    price:40,
    isHot:false
}


//type ko alias objects 

type Tea={
    name:string;
    price:number;
    ingredients:string[];//array string type nai hunu parxa 

}


const adrakChai:Tea={
    name:"Adrak Chai",
    price:60,
    ingredients:["tea leaves","ginger","milk","sugar"]
}

type Cup={size:string};
let smallCup:Cup={size:"200ml"};
let largeCup:Cup={size:"500ml",}; 
smallCup=largeCup;

//data type split out 

type Iteam={name:string, quantity:number};
type Address={street:string, city:string, country:string};
type Order={items:Iteam[], address:Address};

//intersting kahani partials 
type chai ={
    name:string;
    price:number;
    isHot:boolean;
}

const updateChai=(updates:Partial<chai>)=>{
    console.log(updates);
}

updateChai({price:70});
updateChai({isHot:false});
updateChai({});//empty pani hunxa accept which can be problem

//optional chaining and Required
type ChaiOrder={
    name?:string;
    price?:number;
    isHot?:boolean;
}

const myOrder=(order:Required<ChaiOrder>)=>{
    console.log(order);
}

myOrder({name:"Tulsi Chai", price:80, isHot:true});

//pick

type Chai={
    name:string;
    price:number;
    isHot:boolean;
    ingredients:string[];
}

type BasicChaiInfo=Pick<Chai,"name" | "price">;

//uses of pick 
//sabai property chaindaina bus pick gareko matrai lina milxa 

const ChaiInfo:BasicChaiInfo={
    name:"Lemon Tea",
    price:45
}

//===omit====
type Chainew={
    name:string;
    price:number;
    isHot:boolean;
    secretIngredients:string[];
}

type PublicChaiInfo=Omit<Chainew,"secretIngredients">;//yaha string ma dina parxa 




// 1. What is an Object in TypeScript?

// An object represents a collection of key–value pairs, where keys are strings (or symbols) and values can be of any type.

// TypeScript adds type safety on top of JavaScript objects.

// const user = {
//   name: "Sanjeet",
//   age: 22,
// };

// 2. Object Type Annotation

// You can explicitly define the shape of an object.

// const user: {
//   name: string;
//   age: number;
// } = {
//   name: "Sanjeet",
//   age: 22,
// };


// ✅ Prevents missing or extra properties.

// 3. Optional Properties (?)

// Used when a property may or may not exist.

// const student: {
//   name: string;
//   roll?: number;
// } = {
//   name: "Sanjeet",
// };

// 4. Readonly Properties

// Prevents modification after initialization.

// const config: {
//   readonly apiUrl: string;
// } = {
//   apiUrl: "https://api.example.com",
// };

// // config.apiUrl = "new-url"; ❌ Error

// 5. Object as Function Parameter

// Very common in real projects.

// function printUser(user: { name: string; age: number }) {
//   console.log(user.name, user.age);
// }

// printUser({ name: "Sanjeet", age: 22 });

// 6. Type Alias with Objects (Recommended)

// Instead of repeating object shapes, use type aliases.

// type User = {
//   name: string;
//   age: number;
//   isAdmin: boolean;
// };

// const admin: User = {
//   name: "Sanjeet",
//   age: 22,
//   isAdmin: true,
// };

// 7. Interface with Objects

// Interfaces are commonly used in React, Angular, APIs.

// interface User {
//   name: string;
//   age: number;
// }

// const user: User = {
//   name: "Sanjeet",
//   age: 22,
// };


// 👉 Interfaces are extendable, types are more flexible.

// 8. Nested Objects

// Objects can contain other objects.

// type Address = {
//   city: string;
//   country: string;
// };

// type User = {
//   name: string;
//   address: Address;
// };

// const user: User = {
//   name: "Sanjeet",
//   address: {
//     city: "Kathmandu",
//     country: "Nepal",
//   },
// };

// 9. Index Signature (Dynamic Object Keys)

// Used when keys are not known in advance.

// type Scores = {
//   [subject: string]: number;
// };

// const marks: Scores = {
//   math: 90,
//   science: 85,
// };

// 10. Object Destructuring with Types
// const user = { name: "Sanjeet", age: 22 };

// const { name, age }: { name: string; age: number } = user;

// 11. Excess Property Check

// TypeScript prevents passing extra fields.

// type User = {
//   name: string;
// };

// const user: User = {
//   name: "Sanjeet",
//   // age: 22 ❌ Error
// };

// 12. Object vs object vs {} vs Object
// Type	Meaning
// object	Any non-primitive
// {}	Any value except null & undefined
// Object	Very broad, avoid using
// { name: string }	Best & safest

// ✅ Always prefer explicit object shapes

// 13. Real-World Usage (React / APIs)
// interface ApiResponse {
//   success: boolean;
//   data: object;
// }

// function fetchUser(): ApiResponse {
//   return {
//     success: true,
//     data: { name: "Sanjeet" },
//   };
// }