// class Chai {
//     flavor: string;
//     price: number;
//     //without constroutor, we can initialize properties like this
//     constructor(flavor:string){
//         this.flavor = flavor
//         console.log("Chai flavor is: " + this.flavor);
//     }
// }

// const masalaChai= new Chai();
// masalaChai.flavor = "Spicy";
// masalaChai.price = 7;

// access modifiers: public, private, protected

class Chai {
public flavor:string="masaola";
private secretIngredients="Cardamon";
reveal(){
    return this.secretIngredients;
}

}


class shop{
    protected shopName="Chai Point";

}

class Branch extends shop{
    getName(){
        return this.shopName;//can access protected member
    }
}

// new Branch().getName();

class walat{
    #balance=100//private field
    getBalance(){
        return this.#balance;
    }
}

const w =new walat();

w.getBalance();

class cup{
    readonly capacity:number=250;
    constructor(capacity:number){
        this.capacity=capacity;
    }
}

class ModernChai {
    private _sugar=2;
    //getter and setter
    get sugar(){
        return this._sugar;
    }

    set sugar(value:number){
        if(value<0){
            console.log("Sugar level cannot be negative");
            this._sugar;
        }
    }
}

const c=new ModernChai();
c.sugar=5;

class ElChai{
    static shopName="chai code caffe"
    constructor(public flavor:string){

    }
}
console.log(ElChai.shopName);

abstract class Drink{
    abstract make():void;
}

class MyChai extends Drink{
    make(){
        console.log("Making chai");
    }
}

class Heater{
    heat(){}
}

class ChaiMaker{
    constructor(private heater:Heater){}
    makeChai(){
        this.heater.heat();//composition
    }
}


//========= Object-Oriented Programming (OOP) in TypeScript

// TypeScript fully supports OOP concepts and adds type safety on top of JavaScript. Since you’re already working with TS concepts, this will fit naturally.

// 1️⃣ Class and Object
// class Person {
//   name: string;
//   age: number;

//   constructor(name: string, age: number) {
//     this.name = name;
//     this.age = age;
//   }

//   greet(): void {
//     console.log(`Hello, my name is ${this.name}`);
//   }
// }

// const p1 = new Person("Sanjeet", 22);
// p1.greet();

// 2️⃣ Access Modifiers
// Modifier	Meaning
// public	Accessible everywhere (default)
// private	Accessible only inside the class
// protected	Accessible inside class & subclasses
// class User {
//   public username: string;
//   private password: string;
//   protected role: string;

//   constructor(username: string, password: string) {
//     this.username = username;
//     this.password = password;
//     this.role = "user";
//   }
// }

// 3️⃣ Inheritance (extends)
// class Admin extends User {
//   constructor(username: string, password: string) {
//     super(username, password);
//     this.role = "admin"; // allowed (protected)
//   }

//   getRole() {
//     return this.role;
//   }
// }

// 4️⃣ Encapsulation (Getters & Setters)
// class BankAccount {
//   private balance: number = 0;

//   get getBalance(): number {
//     return this.balance;
//   }

//   set deposit(amount: number) {
//     if (amount > 0) {
//       this.balance += amount;
//     }
//   }
// }

// const acc = new BankAccount();
// acc.deposit = 500;
// console.log(acc.getBalance);

// 5️⃣ Abstraction (Abstract Class)
// abstract class Shape {
//   abstract area(): number;

//   display(): void {
//     console.log("Calculating area...");
//   }
// }

// class Rectangle extends Shape {
//   constructor(private width: number, private height: number) {
//     super();
//   }

//   area(): number {
//     return this.width * this.height;
//   }
// }

// 6️⃣ Interface (Contract)
// interface Auth {
//   login(): void;
//   logout(): void;
// }

// class Customer implements Auth {
//   login() {
//     console.log("Customer logged in");
//   }

//   logout() {
//     console.log("Customer logged out");
//   }
// }


// 👉 Interface vs Abstract Class

// Interface → only structure

// Abstract class → structure + implementation

// 7️⃣ Polymorphism
// class Animal {
//   sound(): void {
//     console.log("Animal sound");
//   }
// }

// class Dog extends Animal {
//   sound(): void {
//     console.log("Bark");
//   }
// }

// const a: Animal = new Dog();
// a.sound(); // Bark

// 8️⃣ Constructor Parameter Properties (TS Feature 🔥)
// class Student {
//   constructor(
//     public name: string,
//     private roll: number
//   ) {}
// }

// const s1 = new Student("Sanjeet", 96);

// 9️⃣ Static Members
// class MathUtil {
//   static PI = 3.14;

//   static circleArea(radius: number) {
//     return MathUtil.PI * radius * radius;
//   }
// }

// console.log(MathUtil.circleArea(5));

// 🔑 Key OOP Pillars in TypeScript

// Encapsulation – private/protected members

// Inheritance – extends

// Abstraction – abstract class, interface

// Polymorphism – method overriding

// 💡 Where You’ll Use OOP in Real Projects

// Angular / NestJS (heavily OOP-based)

// Clean architecture in React / Next.js

// Backend services (controllers, services, repositories)

// Large-scale TS apps (admin panels, dashboards)