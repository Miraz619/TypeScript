


const student= <T extends {id: number, name:string}>(studnentInfo:T)=>{


    return {
        course: "next level",
        ...studnentInfo
    }

}

const student1={
    id: 123,
    name: "kousik",
    hasPen: true
}

const student2={
    name:"ashik"  


}

const student3={
    valid: true
}

const fullStudent=student(student1);

console.log(fullStudent);


