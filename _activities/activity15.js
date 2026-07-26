"use strict"

/*let addBtn = document.querySelector(`#addBtn`);
let loginBtn = document.querySelector(`#loginBtn`);
let removeBtn = document.querySelector(`#removeBtn`);
let clearBtn = document.querySelector(`#clearBtn`);
let adataBtn= document.querySelector(`#adataBtn`);
let gdataBtn= document.querySelector(`#gdataBtn`);

let msgShow = document.querySelector(`.msg`);
let userNameInput = document.querySelector(`#userNameInput`);
let userName = localStorage.getItem(`userName`);

addBtn.addEventListener("click", function () {
    localStorage.setItem("userName", userNameInput.value);
    location.reload();
});
loginBtn.addEventListener("click", function () {
    msgShow.innerHTML = `Hello ${userName}`;
});
removeBtn.addEventListener("click",function(){
    localStorage.removeItem("userName");
    location.reload();
});
clearBtn.addEventListener("click",function(){
    localStorage.clear();
    location.reload();
});

adataBtn.addEventListener("click",function(){
   let userslist=[
    {name:`Ali`,age:2},
    {name:`Ahmed`,age:5},
];
   localStorage.setItem(`users`,JSON.stringify(userslist));
   location.reload();
});
gdataBtn.addEventListener("click",function(){
    let usersData= JSON.parse(localStorage.getItem(`users`));
    for (const userData of usersData) {
        for (const user in userData) {
        console.log(userData[user]);
    }
    }
});
*/
/*
let postsdiv = document.querySelector(`.posts`);

async function getPost() {
    try {
        let response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
        if (response.ok) {
            let resData = await response.json();
            // Pass the fetched array straight to your display function
            displayContent(resData);
        } else {
            console.error(`HTTP Error: ${response.status}`);
        }
    } catch (error) {
        console.log(`An error occurred: ${error}`);
    }
}
    
function displayContent(dataArray) {
    let contentContainer = ``;
    for (const post of dataArray) {
        contentContainer += `
        <div class="card">
            <span>User ID: ${post.userId}</span>
            <div class="card-body">
                <h4 class="card-title">${post.title}</h4>
                <p class="card-text">${post.body}</p>
            </div>
            <p class="card-text">Post ID: ${post.id}</p>
        </div>
        `;
    }
    postsdiv.innerHTML = contentContainer;
}
getPost();
*/