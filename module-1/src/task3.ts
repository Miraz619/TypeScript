

type UserResponse ={
    info?: {
        address?: {
            zipCode?: string;
        }
    }
}

const getZipCode = (value:UserResponse)=>{


       return value?.info?.address?.zipCode?? '00000';
}

// let code;

// console.log(code);

const st={

}
const result= getZipCode(st);

console.log(result);
