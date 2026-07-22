let elename= document.querySelector("#name");
let eleage=document.querySelector("#age");
let elejob=document.querySelector("#job");
let elebtn=document.querySelector(".btn");
function field() {
    if (elename.value.length==0||eleage.value.length==0||elejob.value.length==0) {
        alert("please fill all fields");
    }
    else {
        console.log(`Name: `,elename.value);
        console.log(`Age: `,eleage.value);
        console.log(`Job: `,elejob.value);
        if(eleage.value<18){
            alert("You are under age");
        }
        else{
            alert("Registeration completed");
        }
    }
}
elebtn.addEventListener("click",field);

