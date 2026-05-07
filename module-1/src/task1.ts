

type CartItem ={
    name : string;
    price: number;
    quantity?: number;  
}

const calculateTotal = (cart:CartItem)=>{

    const{name, price, quantity=1}= cart;

    return price*quantity;

}



const Item1: CartItem={
    name: "cofee",
    price: 43
}

const totalPrice=calculateTotal(Item1);

console.log(totalPrice);
