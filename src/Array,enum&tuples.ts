const chaiFlavours:string[]=
["Masala","Ginger","Cardamom"];

const chaiPrices:number[]=[50,60,70];
const isHotChai:boolean[]=[true,true,false];

const rating:Array<number>=[5,4.5,4.8];

//array of objects 
type Chai={
    name:string;
    price:number;
    isHot:boolean;
}

const chaiMenu:Chai[]=[
    {name:"Masala",price:50,isHot:true},
    {name:"Ginger",price:60,isHot:true},
    {name:"Cardamom",price:70,isHot:false}
];

const cities :readonly string[]=["Delhi","Mumbai","Bangalore"];
// cities.push("Chennai"); //error

//multidimension arrays 2d 
const table:number[][]=[
    [1,2,3],
    [4,5,6],
    [7,8,9],
]


//tuple

let chaiTuple:[string,number];
chaiTuple=["Masala",50];

// chaiTuple=[20,"Ginger"];//error
chaiTuple[0]="Cardamom";

let userInfo:[string,number,boolean?];

userInfo=["Admin",1,true];
userInfo=["Guest",2];

//readonly tuple

let readonlyTuple:readonly [number,number]=[10,20];
// readonlyTuple[0]=30;//error

//named tuples
const chaiItems:[name:string,price:number,isHot:boolean][]=[
    ["Masala",50,true],
    ["Ginger",60,true],
    ["Cardamom",70,false]
];

//=======enums=======

enum CupSize{
    SMALL,
    MEDIUM,
    LARGE
}

const myCupSize:CupSize=CupSize.MEDIUM;

enum status{
    PENDING=100,
    IN_PROGRESS, //it gets 101 automatically 
    COMPLETED//ite gets 102 automatically 
}


enum chaiType{
    MASALA="Masala",
    GINGER="Ginger",
    CARDAMOM="Cardamom"
}


function makeChai(type:chaiType){
    console.log(`Making a cup of ${type} chai.`);
}

makeChai(chaiType.MASALA); //option ma aauxa 
// makeChai("masalachai")  //error because only chaiType enum ma define gareko matrai lina milxa

//NOT GOOD PRACTISE
enum RandomEnum{
    ID=1,
    NAME="Chai",
}

const enum Sugars{
    LOW=1,
    MEDIUM=2,
    HIGH=3
}

let t:[string,number]=[ "chai",10 ];
t.push("extra")



// 1️⃣ Arrays in TypeScript

// Arrays store multiple values of the same type.

// 🔹 Syntax
// let numbers: number[] = [1, 2, 3, 4];
// let names: string[] = ["Sanjeet", "Ram", "Hari"];


// or using generic syntax

// let scores: Array<number> = [90, 80, 70];

// 🔹 Mixed types (Union)
// let data: (string | number)[] = ["ID", 101, "Score", 95];

// 🔹 Readonly array
// let fixedArr: readonly number[] = [1, 2, 3];
// // fixedArr.push(4); ❌ Error

// 🔹 Array methods (type-safe)
// numbers.map(n => n * 2);
// numbers.filter(n => n > 2);

// 2️⃣ Enum in TypeScript

// Enums define a set of named constants.

// 🔹 Numeric Enum (default)
// enum Direction {
//   Up,
//   Down,
//   Left,
//   Right
// }

// let move: Direction = Direction.Up;


// ➡ Values start from 0 by default.

// 🔹 Numeric Enum (custom values)
// enum Status {
//   Pending = 1,
//   Approved = 2,
//   Rejected = 3
// }

// 🔹 String Enum (recommended)
// enum UserRole {
//   Admin = "ADMIN",
//   User = "USER",
//   Guest = "GUEST"
// }

// 🔹 Using Enum in logic
// function checkRole(role: UserRole) {
//   if (role === UserRole.Admin) {
//     console.log("Admin access");
//   }
// }

// 🔹 Const Enum (performance)
// const enum HttpStatus {
//   OK = 200,
//   NOT_FOUND = 404
// }


// ✔ Removed at compile time → faster JS

// 3️⃣ Tuples in TypeScript

// Tuples store fixed-length arrays with fixed types at specific positions.

// 🔹 Basic Tuple
// let user: [number, string] = [1, "Sanjeet"];

// 🔹 Tuple with optional value
// let employee: [number, string, boolean?] = [101, "Ram"];

// 🔹 Readonly Tuple
// let point: readonly [number, number] = [10, 20];
// // point[0] = 15 ❌ Error

// 🔹 Named Tuple (clean & readable)
// let student: [id: number, name: string, passed: boolean] = [
//   1,
//   "Sanjeet",
//   true
// ];

// 🔹 Tuple in function return
// function getUser(): [number, string] {
//   return [1, "Admin"];
// }

// 🆚 Quick Comparison
// Feature	Array	Tuple	Enum
// Size	Dynamic	Fixed	Fixed
// Type	Same / Union	Position-based	Constants
// Use Case	Lists	Structured data	Status / Roles
// ✅ When to use what?

// ✔ Array → list of similar items
// ✔ Tuple → structured data (API response, coordinates)
// ✔ Enum → roles, status codes, directions