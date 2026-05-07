
let secretValue: unknown="typescipt is awesome";

const upperValue=(secretValue as string).toUpperCase();
console.log(upperValue);


const logLength =<T extends {length: number}>(value: T)=>{
      
    return value.length;
}

console.log(logLength("ks"));

// console.log(logLength(34));