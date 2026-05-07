
// const course:string="next level web"


// console.log(course);



// let selectedItem: null = null;

// let id: string|number="321";

// id=43;

// console.log(id);

// //non primitive 

// const aray:(string|number) []=["mew", "hamba", "gewgew"];

// aray.push(43);


// const student :{
//     name: string, 
//     id: number,
//     uni: string,
//     isStudent: boolean
// } ={

//     name: "miraz",
//     id:32,
//     uni:'diu',
//     isStudent: false
// }



let user = { name: "Rahim", age: 22 };
const user1= {nick: "karim", id:43};


const newUser={...user, ...user1}


let arr=[4,5];
let arr2=[5,6];
arr=[...arr2];

 console.log(arr);