const employees = [
  {
    id: 1,
    name: "Ahmed",
    age: 22,
    salary: 6000,
    department: "IT",
    active: true
  },
  {
    id: 2,
    name: "Sara",
    age: 27,
    salary: 8500,
    department: "HR",
    active: true
  },
  {
    id: 3,
    name: "Ali",
    age: 20,
    salary: 4500,
    department: "IT",
    active: false
  },
  {
    id: 4,
    name: "Mona",
    age: 30,
    salary: 10000,
    department: "Finance",
    active: true
  },
  {
    id: 5,
    name: "Omar",
    age: 24,
    salary: 7000,
    department: "Marketing",
    active: false
  },
  {
    id: 6,
    name: "Youssef",
    age: 29,
    salary: 12000,
    department: "IT",
    active: true
  }
];
for (let i = 0; i < employees.length; i++) {
    console.log(employees[i].name);
}
for (const emp of employees) {
    console.log(`${emp.name}`);
}
employees.forEach(emp => console.log(emp.name));
const welcome= name => {return "Welcome "+name;};
console.log(welcome(`Seifeldeen`));
const{name,salary}=employees[0];
console.log(name);
console.log(salary);
const employee=employees[0];
const employeesNew={...employees,country:"Egypt"};
console.log(employeesNew);
console.log(`${employee.name} works in ${employee.department} and earns ${employee.salary}`);

