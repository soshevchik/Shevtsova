let items = [];
let nextId = 1;

const form = document.getElementById("createForm");
const resetBtn = document.getElementById("resetBtn");
const tbody = document.getElementById("itemsTableBody");


const dateInput = document.getElementById("dateInput");
const timeSlotSelect = document.getElementById("timeSlotSelect");
const userInput = document.getElementById("userInput");
const commentInput = document.getElementById("commentInput");
const statusSelect = document.getElementById("statusSelect");


const dateError = document.getElementById("dateError");
const timeSlotError = document.getElementById("timeSlotError");
const userError = document.getElementById("userError");
const statusError = document.getElementById("statusError");

const submitBtn = form.querySelector('button[type="submit"]');



function readForm() {
    return {
        id: editId ? editId :nextId++,
        date: dateInput.value,
        time: timeSlotSelect.value,
        user: userInput.value.trim(),
        comment: commentInput.value.trim(),
        status: statusSelect.value
    };
}

function validate(data) {
    let valid = true;


    dateError.textContent = "";
    timeSlotError.textContent = "";
    userError.textContent = "";
    statusError.textContent = "";

    dateInput.classList.remove("invalid");
    timeSlotSelect.classList.remove("invalid");
    userInput.classList.remove("invalid");
    statusSelect.classList.remove("invalid");

    if (!data.date) {
        dateError.textContent = "Обов'язкове поле";
        dateInput.classList.add("invalid");
        valid = false;
    }

    if (!data.time) {
        timeSlotError.textContent = "Обов'язкове поле";
        timeSlotSelect.classList.add("invalid");
        valid = false;
    }

    if (!data.user) {
        userError.textContent = "Обов'язкове поле";
        userInput.classList.add("invalid");
        valid = false;
    }

    if (!data.status) {
        statusError.textContent = "Обов'язкове поле";
        statusSelect.classList.add("invalid");
        valid = false;
    }

    return valid;
}

function addItem(item) {
    items.push(item);
}

function deleteItem(id) {
    items = items.filter(item => item.id !== id);
    render();
}


function render() {
    tbody.innerHTML = "";

    items.forEach((item, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.date}</td>
            <td>${item.time}</td>
            <td>${item.user}</td>
            <td>${item.comment}</td>
            <td>${item.status}</td>
            <td>
            <button data-id="${item.id}" class=delbtn>Видалити</button>
            <button data-id = "${item.id}" class="editBtn">Редагувати</button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

function clearForm() {
    form.reset();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const data = readForm();

    if (!validate(data)) return;
    if (editId) {
        items = items.map(item => item.id === editId ? data : item);
    } 
    else {
        addItem(data);
    }
    render();
    clearForm();
    editId = null;
    submitBtn.textContent = "Додати";
});

resetBtn.addEventListener("click", clearForm);

tbody.addEventListener("click", function(e) {
    if (e.target.tagName !== "BUTTON") return;

    const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("editBtn")) {
        startEdit(id);
    } else {
        deleteItem(id);
    }
});



let editId = null;

function startEdit(id){
    const item = items.find(i=>i.id===id);
    if (!item) return;
    dateInput.value = item.date;
    timeSlotSelect.value = item.time;
    userInput.value = item.user;
    commentInput.value = item.comment;
    statusSelect.value = item.status;
    editId = id;
    submitBtn.textContent = "Зберегти";
}
   

