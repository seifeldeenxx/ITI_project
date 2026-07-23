/*let eleh1=document.querySelector(`h1`);
eleh1.addEventListener(`click`,function(){
    eleh1.style.color=`blue`;
    eleh1.style.backgroundColor=`violet`;
    eleh1.style.marginTop=`150px`;
})*/

/*let elediv = document.createElement(`div`);
document.body.appendChild(elediv);
elediv.setAttribute(`class`,`newItem`);
elediv.id=`eleDemo`;
let text=document.createTextNode(`New text by js`);
elediv.appendChild(text);
document.getElementById(`removeThis`).remove();*/

let user= {
    fullName:"Ahmed Mohamed",
    Age:30,
    salary:5000,
    son:{
        fullName:"Dina Ahmed",
        gender:"Male",
    }
}
console.log(user);
let{fullName:userNane,age:userAge,son:{fullName:sonFullName,gender:sonGender}}
= user;
console.log(`Full Name:${userNane}, Age: ${userAge}\nSon Full Name: ${sonFullName},Gender:${sonGender}`)