/*part1:
1- Array جديدة بنفس الطول
2- find()
3- Array جديدة بالعناصرر اللي حددت الشرط
4- undefined
5- Arrays
*/
/*part2:
1- false
2- true
3- true
4- true
5- false
*/
/*part3:
1- map
2- filter
3- find
4- map
*/

const fruits=["Apple","Banana","Orange"];
for (const fruit of fruits) {
    console.log(`${fruit}`);
}
for (const fruitind in fruits) {
    console.log(`${fruitind}`);
}
fruits.forEach((key,index) => {console.log(`${index} => ${key}`);});
const students = [
    {name:"Ali", degree:70},
    {name:"Sara", degree:95},
    {name:"Ahmed", degree:40},
    {name:"Mona", degree:85},
    {name:"Omar", degree:55}
];
const nameArray=students.map(students => students.name);
console.log(nameArray);
const passArray=students.filter(students => students.degree>=60);
console.log(passArray);
const gradeArray=students.find(students => students.degree>90);
console.log(gradeArray);
students.forEach(student=> console.log(student.name));
const nummbers=[5,10,15,20];
const sum=nummbers.reduce((num,current)=>num+current,0);
console.log(sum);



