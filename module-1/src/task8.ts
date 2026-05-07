
// type User={
//     name: string;
//     id: number;

// }


// type proUser ={

//     [T in keyof User]?:User[T];
// }


// interface MyDocument {
//     title: string;
//     content: string;
//     author: string;

// };
// type Draft<T>={

//     readonly [K in keyof T]?: T[K];
// }


// type MyDraft=Draft<MyDocument>;

// const user: MyDraft={

//     title: "aksdf"
// }



interface UserAcoount{
    id: number;
    username: string;
    password: string;
}

type PublicUser =Omit<UserAcoount, "password">;

