

const getUser = (input:string | null)=>{

     if(input){
        console.log(`from ${input}`);
     }

     else{
        console.log("all data");       
     }
}

getUser(null);

let value: unknown = "hello";

console.log(value.length);