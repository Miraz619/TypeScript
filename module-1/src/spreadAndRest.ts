

const book=["bakbakum", "habit"];

const fiction =["masud Rana",  "ami himu"];

const nonFiction =["poor dad rich son", "itelts"];


book.push(...fiction,...nonFiction);

console.log(book);


//obj merged

const user1={
    name: "miraz",
    id:43
}

const user2={
    last: "kasem",
    nid:54
}
const newUser={...user1, ...user2};

console.log(newUser);