
type Number=string[];
type Person ={
    name: string,
    id: number|string,
    home: string,
    nums: Number
}

const Person1: Person={

    name: "miraz",
    id: 43,
    home: "mirpur",
    
    nums:["ts", "sf"]

}

interface User {

   
    id: string,
    desi: string
}


interface Boss extends User{
    name: "mr. boss"
}



const user1 : User ={
    id: 'rr',
    desi: "junior"
}


type Mango=string[];

const mangoes: Mango=["himsago", "rupali"];




type typeAdd= (num1:number, num2:number) => number;

const add:typeAdd=(a,b)=> a+b;

const result=add(4,5);
console.log(result);
