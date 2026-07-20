var user ={
    fullName:"Seifeldeen Mohamed",
    age:19,
    gender:"male",
    job:"Devoloper",
    salary:10000,
    married:false,
    eat: function (meal){
        console.log(`Seifeldeen is eating ${meal}`);
    }
};
console.table(user);
user.eat("pizza");
