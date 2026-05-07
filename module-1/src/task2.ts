
type Person ={
    name: string;
        age: number;    


};

type JobDetails ={
    role: string;
    salary: number;

};

type Employee = Person & JobDetails;


const getProfile= (value: Employee) : string =>{
      
    const{name,role}=value;
    return `Name: ${name}, Role:${role}`
}


const Emp1={
    name: 'miraz',
    age : 25,
    role: "junior",
    salary: 34

}

const emp=getProfile(Emp1);
console.log(emp);

