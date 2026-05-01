

//function

function add (num1:number, num2:number): number{

    return num1+num2;
}


add(4, 4);


//arrow function 


const addArrow =(num1: number, num2: number) : number=> num1+num2


add(5,6);



//function/method in object


const customer ={

    name: "kasem",
    balance: 0,
    addBalance(balance: number):number{
        const totalBalance= this.balance+balance;

        return totalBalance;

    }
}

customer.addBalance(342);


const studentNumber: number[] =[4,5,32];

const newStudentNumber = studentNumber.map((num: number ) : number => num+4);


// rest operator


const sentInvite = (...friends:string[])=>{


   friends.forEach(friend => 
   {
    console.log(`sent invitation to ${friend}`);
   }
   )
}


sentInvite('faysal','jasim','karim');