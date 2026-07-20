var employee ={
    fullName:"Seifeldeen Mohamed",
    Age:18,
    Salary:5000,
    count: function(countyears){
        for(var i=1;i<countyears;i++){
            console.log("year "+ i);
        }
    },
    bonus: function(workyears){
        if(workyears>=5){
            console.log("the salary is "+(5000+((5000)*(10/100))));
        }
        else{
            console.log("the salary is "+(5000));
        }
    },
};
console.log(employee);
employee.count(6);
employee.bonus(6);