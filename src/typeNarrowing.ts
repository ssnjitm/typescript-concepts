//=========== Type Narrowing means:==================
// TypeScript reduces the possible types of a variable based on conditions so you can safely access properties/methods.

// Example:
// function printValue(v: string | number) {
//   if (typeof v === "string") {
//     // TS knows v is string now
//     console.log(v.toUpperCase());
//   } else {
//     // TS knows v is number here
//     console.log(v.toFixed(2));
//   }
// }


// Here, the type went from string | number ➝ either string or number.

// =================What are Type Guards?=====================

// A Type Guard is a special condition that tells TypeScript about the exact type inside a block.

// You already know some built-in guards:

// 🔹 typeof

// Used for primitive types: "string", "number", "boolean", "object", "bigint", "symbol", "undefined".

// if (typeof x === 'string') { ... }

// 🔹 instanceof

// Used for classes.

// if (value instanceof Date) {
//   value.getFullYear();
// }

// 🔹 in

// Used to check whether a property exists in an object.

// type User = { name: string };
// type Admin = { name: string; role: string };

// function check(u: User | Admin) {
//   if ('role' in u) {
//     console.log('Admin:', u.role);
//   } else {
//     console.log('Normal user');
//   }
// }

// ======================Custom Type Guards (is keyword)====================

// Create your own type guards using a function returning value is Type.

// Example:
// type Cat = { meow: () => void };
// type Dog = { bark: () => void };

// function isCat(animal: Cat | Dog): animal is Cat {
//   return (animal as Cat).meow !== undefined;
// }

// function speak(animal: Cat | Dog) {
//   if (isCat(animal)) {
//     animal.meow();
//   } else {
//     animal.bark();
//   }
// }


// Why this works?
// Because TypeScript now understands inside the if, the variable is a Cat.

// =========================Discriminated Unions (best pattern)================

// When you use a common "kind" field for safe narrowing.

// Example:
// type Shape =
//   | { kind: "circle"; radius: number }
//   | { kind: "square"; side: number };

// function area(shape: Shape) {
//   switch (shape.kind) {
//     case "circle":
//       return Math.PI * shape.radius ** 2;

//     case "square":
//       return shape.side * shape.side;
//   }
// }


// This is the cleanest type-safe way to write union logic.



function getChai(kind:string | number){
if(typeof kind === 'string'){
    return `Making chai with ${kind} flavor.`;
  }


  return` Making chai with ${kind} grams of spices.`;
}


function serveChai(msg?:string){
    if(msg){
    return `Serving chai: ${msg}`;
    }
    return `Serving default chai. ${msg}`;
}

function orderChai(quantity:number | string){
    if(typeof quantity === 'number'){
        return `Ordering ${quantity} cups of chai.`;
    }}

//=========================exsuted check ==================

class KulhadChai {
    serve(){
        return "Serving chai in kulhad.";
    }
}

class Cutting{
    serve(){
        return "Serving chai in cutting glass.";
    }
}
//instanceof le check garne kun ko ho vanera 

function serveChaiNow(tea: KulhadChai | Cutting){
    if(tea instanceof KulhadChai){
        return tea.serve();
    }
    if(tea instanceof Cutting){
        return tea.serve();
    }
}

type ChaiOrder = {
    type:string;
    sugar: boolean;
    milk: boolean;
    temperature: number;

}
//use of is keyword

function isChaiOrder(obj:any): obj is ChaiOrder{
    return(
        typeof obj === 'object' &&
        obj !==null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "boolean" &&
        typeof obj.milk === "boolean" &&
        typeof obj.temperature === "number"
    )
}

function serveOrder(item:ChaiOrder | string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with sugar: ${item.sugar}, milk: ${item.milk}, at ${item.temperature}°C.`;
    }
}


// ===type keyword in detail=== 

type MasalaChai={type:"masala"; spices:string[]};
type GingerChai={type:"ginger"; gingerLevel:number};
type CardamomChai={type:"cardamom"; cardamomPods:number};

type Chai=MasalaChai | GingerChai | CardamomChai;

//now narrowing it

function prepareChai(order:Chai){
    switch(order.type){
        case "masala":
            return `Preparing masala chai with spices: ${order.spices.join(", ")}.`;
            break
        case "ginger":
            return `Preparing ginger chai with ginger level: ${order.gingerLevel}.`;
            break
        case "cardamom":
            return `Preparing cardamom chai with ${order.cardamomPods} cardamom pods.`;
            break
    }
}

//arko example with "in" keyword
function brew(order:MasalaChai | GingerChai ){
    if("spices" in order){
        return `Brewing masala chai with spices: ${order.spices.join(", ")}.`;
    }
}




