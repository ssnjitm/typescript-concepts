interface Chai {
    flavor:string
    price:number
    milk?:boolean
}

const masala:Chai={
    flavor:"masala",
    price:30
}


interface Shop{
    readonly id:number
    name:string

}

const s: Shop={
    id:1,
    name:"Chai Point"
}

// s.id=2 //error

interface DiscountCalculator{
    (price:number):number
}

const apply50:DiscountCalculator =(p)=>p*0.5

interface TeaMachine{
    start(price:number):void;
    stop():void;
}

const machine:TeaMachine={
    start(){
        console.log("Machine started")
    }

    ,
    stop() {
        console.log("Machine stopped")
    },
}

//index signature 

interface ChaiRatings{
    [flavor:string]:number
}

const ratgings:ChaiRatings={
    masala:5,
    ginger:4.5 
}

interface User{
    name:string
}

interface User {
    age:number
}


//interface aafai merge hunxa 
const u:User={
    name:"sanjeet",
    age:30
}

interface A {a:string}
interface B {b:string}

interface C extends A,B{
    c:string
}
