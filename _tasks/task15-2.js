let addBtn = document.querySelector("#addBtn");
let clearBtn = document.querySelector("#clearBtn");

let taskInput = document.querySelector("#taskInput");
let taskList = document.querySelector("#taskList");

let task = localStorage.getItem("task");

addBtn.addEventListener("click", function () {
    localStorage.setItem("task", taskInput.value);
    location.reload();
});

clearBtn.addEventListener("click", function () {
    localStorage.clear();
    location.reload();
});

if (task != null) {
    taskList.innerHTML = `
    <div class="newTask mt-2">
        <p>${task}</p>
        <div>
            <button type="button" id="editBtn-1" class="btn btn-light">
                <img src="../images/360_F_525111959_3UqU8eEHUeeLKAebDI8DlfjZhIfpAodi.jpg" alt="edit">
            </button>

            <button type="button" id="removeBtn-1" class="btn btn-light">
                <img src="../images/images.png" alt="remove">
            </button>
        </div>
    </div>
    <hr>
    `;

    let removeBtn = document.querySelector("#removeBtn-1");
    let editBtn = document.querySelector("#editBtn-1");

    removeBtn.addEventListener("click", function () {
        localStorage.removeItem("task");
        location.reload();
    });

    editBtn.addEventListener("click", function () {
        taskInput.value = task;
    });
}