const movie1 = {
    id: 1,
    title: "Interstellar",
    rating: 8.7,
    isReleased: true,
    genres: ["Sci-Fi", "Drama", "Adventure"]
};
const movie2 = {
    id: 2,
    title: "Avengers: Endgame",
    rating: 8.4,
    isReleased: true,
    genres: ["Action", "Advanture", "Sci-Fi"]
};
const movies = [movie1, movie2];
console.log(movies);
console.log(movie1.title);
console.log(movie1.genres);
console.log(movie1.genres[0]);
const course1 = {
    id: 101,
    name: "Angular",
    price: 5000,
    duration: "3 Months",
    certificate: true
};
const course2 = {
    id: 102,
    name: "React",
    price: 4000,
    duration: "2 Months",
};
const courses = [course1, course2];
console.log(courses);
const customer1 = {
    id: 1,
    name: "Rushi",
    email: "rushi@gmail.com",
    phone: "987654321"
};
const customer2 = {
    id: 2,
    name: "Ruya",
    email: "ruya@gmail.com",
    phone: null
};
const customers = [
    customer1,
    customer2
];
console.log(customers);
const employee1 = {
    id: 1,
    name: "Regaltos",
    role: "developer",
    status: "active"
};
const employee2 = {
    id: 2,
    name: "Kirito",
    role: "tester",
    status: "inavtive"
};
const employee3 = {
    id: 3,
    name: "Asta",
    role: "manager",
    status: "active"
};
const employees = [
    employee1,
    employee2,
    employee3
];
console.log(employees);
const user1 = {
    id: 101,
    name: "Luffy",
    email: "luffy@gmail.com",
    address: {
        city: "Pune",
        state: "Maharashtra",
        pincode: 411014
    }
};
// Without pincode used ?
const user2 = {
    id: 102,
    name: "Zoro",
    email: "zoro@gmail.com",
    address: {
        city: "Mumbai",
        state: "Maharashtra",
    }
};
const users = [
    user1,
    user2
];
console.log(users);
//Access it
console.log(user1.name);
console.log(user1.address);
console.log(user1.address.city);
console.log(user1.address.state);
console.log(user1.address.pincode);
const account1 = {
    accountNumber: "Acc101",
    holderName: "Rushi",
    balance: 30000,
    accountType: "savings",
    nomiee: "Zoro",
    isActive: true
};
const account2 = {
    accountNumber: "Acc102",
    holderName: "Luffy",
    balance: 303000,
    accountType: "current",
    nomiee: "Kirito",
    isActive: false
};
const accounts = [account1, account2];
console.log(accounts);
const company1 = {
    id: 1,
    name: "TechSoft",
    departments: [
        {
            id: 101,
            name: "Development",
            employees: [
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
            id: 102,
            name: "Testing",
            employees: [
                {
                    id: 3,
                    name: "Izumi",
                    salary: 89000
                }
            ]
        }
    ]
};
console.log(company1.name);
console.log(company1.departments[0].name);
console.log(company1.departments[0].employees);
console.log(company1.departments[0].employees[0].name);

