

type Generic<T> = Array<T>

const fruits : Generic<string>=["mango", "lichi", "kathal"];

const result: Generic<number>=[3,4,4];


type User<T>={
    name : string,
    cg: number,
    data:T

}


const user1: User<string>={

    name: 'miraz',
    cg: 3.4,
    data:"junior"
}

interface Fruit <T> {

    name:string,
    kg: number,
    generic: T
}


interface Details <T>{

   found:string,
   age:T 
}

const mango:Fruit<Details<string>>={
    name: "rupali",
    kg:4,
    generic: {
        found:"raj",
        age: "3 year"
    }
}


//generic function

type Multi = (num1: number, num2:number)=>number;

const mul: Multi=(num1,num2) =>num1*num2;


const add =<T,U> (num1:T, num2: U ) =>  {

    return [num1,num2];
}

const re=add({id:43},6);