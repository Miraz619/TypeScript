

type User ={

    name: string;
    id: string,
    address : {

        city: string,
        division: string
    }
    gender: "male" |"female"

}

const user1 : User ={


    name: "mriaz",
    id: "24554",
    address: {
        city: "dhaka",
        division: "dhaka"
    },
    gender: "female"
}


const user2: User ={


    name: "fatiha",
    id: "24554",
    address: {
        city: "dhaka",
        division: "dhaka"
    },
    gender: "female"
}

   type IsAdmin = true;
   const isAdmin : IsAdmin=true;