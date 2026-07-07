//1. Movie 
type Movie = {
    id : number;
    title: string;
    rating: number;
    isReleased: boolean;
    genres:string[];
}

const movie1: Movie ={
    id: 1,
    title: "Interstellar",
    rating: 8.7,
    isReleased: true,
    genres:["Sci-Fi", "Drama","Adventure"]
};

const movie2: Movie ={
    id: 2,
    title: "Avengers: Endgame",
    rating: 8.4,
    isReleased: true,
    genres:["Action","Advanture","Sci-Fi"]
};

const movies: Movie[] = [movie1, movie2];
console.log(movies)
console.log(movie1.title);
console.log(movie1.genres);
console.log(movie1.genres[0]);


//2.Course 
type Course = {
    id: number;
    name: string;
    price: number;
    duration: string;
    certificate?: boolean;
};


const course1: Course ={
    id: 101,
    name: "Angular",
    price: 5000,
    duration:"3 Months",
    certificate: true
};

const course2: Course = {
    id: 102,
    name: "React",
    price: 4000,
    duration:"2 Months",
    
}


const courses: Course[] = [course1,course2];
console.log(courses)
export {};

//3. Customer

type Customer = {
    id:number
    name: string
    email:string
    phone:string | null;
};

const customer1: Customer ={
    id:1,
    name: "Rushi",
    email: "rushi@gmail.com",
    phone: "987654321"
};

const customer2: Customer = {
    id:2,    
    name:"Ruya",
    email: "ruya@gmail.com",
    phone: null
}

const customers: Customer[] = [
    customer1,
    customer2
];

console.log(customers)


//4. Employee
type Employee1 = {
    id: number;
    name: string;
    role: "developer" | "tester" | "manager";
    status: "active" | "inavtive";
};

const employee1: Employee1= {
    id: 1,
    name: "Regaltos",
    role:"developer",
    status:"active"
};

const employee2: Employee1 = {
    id: 2,
    name: "Kirito",
    role:"tester",
    status:"inavtive"
};

const employee3: Employee1 = {
    id: 3,
    name: "Asta",
    role: "manager",
    status: "active"
}

const employees: Employee1[]=[
    employee1,
    employee2,
    employee3

];
console.log(employees);


//5 
type Address = {
    city: string;
    state:string;
    pincode?: number;
};

type User = {
    id: number;
    name: string;
    email: string;
    address: Address;
};

const user1: User = {
    id: 101,
    name: "Luffy",
    email: "luffy@gmail.com",
    address:{
        city: "Pune",
        state: "Maharashtra",
        pincode: 411014
    }
};

// Without pincode used ?
const user2: User = {
    id: 102,
    name: "Zoro",
    email: "zoro@gmail.com",
    address:{
        city:"Mumbai",
        state: "Maharashtra",
        
    }
};


const users : User[] =[
    user1,
    user2
];

console.log(users);


//Access it
console.log(user1.name)
console.log(user1.address);
console.log(user1.address.city);
console.log(user1.address.state);
console.log(user1.address.pincode);


//6
type AccountType = "savings" | "current";
type BankAccount = {
    accountNumber: string;
    holderName: string;
    balance: number;
    accountType: AccountType;
    nomiee: string | null;
    isActive: boolean;

};

const account1: BankAccount = {
    accountNumber: "Acc101",
    holderName: "Rushi",
    balance: 30000,
    accountType: "savings",
    nomiee: "Zoro",
    isActive: true
};

const account2: BankAccount = {
    accountNumber: "Acc102",
    holderName: "Luffy",
    balance: 303000,
    accountType: "current",
    nomiee: "Kirito",
    isActive: false
}

const accounts: BankAccount[] = [account1, account2];

console.log(accounts)


type Employee = {
    id:number;
    name: string;
    salary: number;
};

type Department ={
    id: number;
    name: string;
    employees: Employee[];
};

type Company = {
    id: number;
    name: string;
    departments: Department[];
};

const company1: Company={
    id: 1,
    name: "TechSoft",
    departments :[
        {
            id: 101,
            name:"Development",
            employees:[
                {
                    id: 1,
                    name: "Naruto",
                    salary: 50000
                },
                {
                    id: 2,
                    name: "Minori",
                    salary: 35000
                }
            ]
        },
        {
            id:102,
            name:"Testing",
            employees:[
                {
                    id:3,
                    name:"Izumi",
                    salary: 89000
                }
            ]
        }
    ]
};


console.log(company1.name)
console.log(company1.departments[0].name);
console.log(company1.departments[0].employees);
console.log(company1.departments[0].employees[0].name);