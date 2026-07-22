let students = [
    student1={
        id: 1,
        name: "Mostafa Mohamed",
        age: 28,
        city: "Cairo",
        grade: 95,
        isGraduated: true,
        skills: ["HTML", "CSS", "JS"]
    },
    student2={
        id: 2,
        name: "Ali Hassan",
        age: 17,
        city: "Alex",
        grade: 60,
        isGraduated: false,
        skills: ["HTML"]
    },
    student3={
        id: 3,
        name: "Sara Ali",
        age: 24,
        city: "Mansoura",
        grade: 88,
        isGraduated: true,
        skills: ["HTML", "CSS", "JS", "React"]
    }
];
console.log(`number of student= `,students.length);
console.log(`name of first student= `,students[0].name);
console.log(`name of last student= `,students[(students.length)-1].name);
for(let i=0;i<students.length;i++){
    console.log("name of student",i,"= " ,students[i].name);
}
for(let i=0;i<students.length;i++){
    console.log("Name : ",students[i].name);
    console.log("Age : ",students[i].age);
    console.log("City : ",students[i].city);
    console.log("Grade : ",students[i].grade);
    console.log("-----------");
}


