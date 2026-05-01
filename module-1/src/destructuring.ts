

const uni ={
    name : "diu",
    address: "savar",
    departments : {
        dep1: "cse",
        dep2: "eng",
        dep3: "nfe"
    }
}

const {name, departments:{dep1:dep3}} =uni;

console.log(name,dep3);


