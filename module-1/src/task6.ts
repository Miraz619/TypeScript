

const getProductProp=<T,K extends keyof T>(obj:T, key:K)=>{

   return obj[key];

}


const product ={
    id: 101,
    name: "keyboard",
    price: 50
}



const result=getProductProp(product,"name");

console.log(result);


const getPropertyFromObj = <X>(obj: X, key: keyof X) => {
  return obj[key];
};


const product1 = {
  brand: "HP",
};

const student = {
  id: 123,
  class: "four",
};

const result2 = getPropertyFromObj(product1, "brand");
const result3 = getPropertyFromObj(student, "id");