let buttonEle = document.querySelectorAll(".btn");
function sayHello(user){
    alert(`Hello ${user}`);
}
for(let i=0;i<buttonEle.length;i++){
    buttonEle[i].addEventListener("click",function(){
        sayHello(`Seifeldeen`);
    });
}