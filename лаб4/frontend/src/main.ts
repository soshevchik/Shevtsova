import "./style.css";

import {
  createShift,
  deleteShift,
  getShifts,
  updateShift
} from "./apiClient";
import type { ApiError } from "./dtos";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <h1>Сервіс чергувань у лабораторії</h1> 
  <h2>Додати чергування</h2>

  <p id="notice"></p>
  <p id="listStatus"></p>

  <div class="container">
    <form id="createForm">
      <div>
        <label for="dateInput">Дата</label>
        <input id="dateInput" type="date" required>
        <p class="error" id="dateError"></p>
      </div>

      <div>
        <label for="timeSlotSelect">Час</label>
        <select id="timeSlotSelect" required>
          <option value=""></option>
          <option value="10:00">Ранок</option>
          <option value="14:00">День</option>
          <option value="18:00">Вечір</option>
        </select>
        <p class="error" id="timeSlotError"></p>
      </div>

      <div>
        <label for="userInput">Користувач</label>
        <input id="userInput" type="number" required>
        <p class="error" id="userError"></p>
      </div>

      <div>
        <label for="commentInput">Коментар</label>
        <textarea id="commentInput" rows="4"></textarea>
        <p class="error" id="commentError"></p>
      </div>

      <div>
        <label for="statusSelect">Статус</label>
        <select id="statusSelect" required>
          <option value=""></option>
          <option value="planned">planned</option>
          <option value="completed">completed</option>
        </select>
        <p class="error" id="statusError"></p>
      </div>

      <button type="submit" id="createBtn">Додати</button>
      <button type="button" id="resetBtn">Очистити</button>
    </form>

    <section>
      <h2>Список чергувань</h2>
      <table id="Table">
        <thead>
          <tr>
            <th class="number">#</th>
            <th class="data">Дата</th>
            <th class="time">Час</th>
            <th class="user">Користувач</th>
            <th class="comment">Коментар</th>
            <th class="status">Статус</th>
            <th class="action">Дії</th>
          </tr>
        </thead>   
        <tbody id="itemsTableBody"></tbody>
      </table>
    </section>
  </div>
`;

const form = document.querySelector<HTMLFormElement>("#createForm")!;
const createBtn = document.querySelector<HTMLButtonElement>("#createBtn")!;
const resetBtn = document.querySelector<HTMLButtonElement>("#resetBtn")!;

let editingId: number | null = null;

const dateInput = document.querySelector<HTMLInputElement>("#dateInput")!;
const timeSlotSelect = document.querySelector<HTMLSelectElement>("#timeSlotSelect")!;
const userInput = document.querySelector<HTMLInputElement>("#userInput")!;
const commentInput = document.querySelector<HTMLTextAreaElement>("#commentInput")!;
const statusSelect = document.querySelector<HTMLSelectElement>("#statusSelect")!;

function showNotice(text: string, isError = false): void {
  const notice = document.querySelector<HTMLParagraphElement>("#notice")!;
  notice.textContent = text;
  notice.style.color = isError ? "red" : "green";
}

function setStatus(text: string): void {
  document.querySelector<HTMLParagraphElement>("#listStatus")!.textContent = text;
}

function clearErrors(): void {
  document.querySelectorAll(".error").forEach((el) => {
    el.textContent = "";
  });

  document.querySelectorAll(".invalid").forEach((el) => {
    el.classList.remove("invalid");
  });
}

function validateForm(): boolean {
  clearErrors();

  let isValid = true;

  if (!dateInput.value) {
    document.querySelector("#dateError")!.textContent = "Вкажіть дату";
    dateInput.classList.add("invalid");
    isValid = false;
  }

  if (!timeSlotSelect.value) {
    document.querySelector("#timeSlotError")!.textContent = "Оберіть час";
    timeSlotSelect.classList.add("invalid");
    isValid = false;
  }

  if (!userInput.value) {
    document.querySelector("#userError")!.textContent = "Вкажіть ID користувача";
    userInput.classList.add("invalid");
    isValid = false;
  }

  if (!statusSelect.value) {
    document.querySelector("#statusError")!.textContent = "Оберіть статус";
    statusSelect.classList.add("invalid");
    isValid = false;
  }

  return isValid;
}

async function loadShifts(): Promise<void> {
  setStatus("Завантаження...");

  try {
    const shifts = await getShifts();
    const tbody = document.querySelector<HTMLTableSectionElement>("#itemsTableBody")!;
    tbody.innerHTML = "";

    if (!shifts.length) {
      setStatus("Немає даних");
      return;
    }

    shifts.forEach((item, index) => {
      const tr = document.createElement("tr");

     const numberTd = document.createElement("td");
numberTd.textContent = String(index + 1);

const dateTd = document.createElement("td");
dateTd.textContent = item.date;

const timeTd = document.createElement("td");
timeTd.textContent = item.time;

const userTd = document.createElement("td");
userTd.textContent = String(item.userId);

const commentTd = document.createElement("td");
commentTd.textContent = item.comment || "—";

const statusTd = document.createElement("td");
statusTd.textContent = item.status;

const actionsTd = document.createElement("td");

const editButton = document.createElement("button");
editButton.className = "editBtn";
editButton.dataset.editId = String(item.id);
editButton.textContent = "Редагувати";

const deleteButton = document.createElement("button");
deleteButton.className = "delbtn";
deleteButton.dataset.id = String(item.id);
deleteButton.textContent = "Видалити";

actionsTd.append(editButton, deleteButton);

tr.append(
  numberTd,
  dateTd,
  timeTd,
  userTd,
  commentTd,
  statusTd,
  actionsTd
);
      tbody.appendChild(tr);
    });

    setStatus("");

    document.querySelectorAll<HTMLButtonElement>(".delbtn").forEach((button) => {
      button.addEventListener("click", async () => {
        const id = Number(button.dataset.id);

        if (!confirm("Видалити запис?")) return;

        await deleteShift(id);
        showNotice("Запис видалено");
        await loadShifts();
      });
    });

    document.querySelectorAll<HTMLButtonElement>(".editBtn").forEach((button) => {
      button.addEventListener("click", () => {
        const id = Number(button.dataset.editId);
        const item = shifts.find((x) => x.id === id);

        if (!item) return;

        editingId = id;

        dateInput.value = item.date;
        timeSlotSelect.value = item.time;
        userInput.value = String(item.userId);
        commentInput.value = item.comment;
        statusSelect.value = item.status;

        createBtn.textContent = "Оновити";
      });
    });
  } catch (error) {
    const err = error as ApiError;
    setStatus(`Помилка завантаження (${err.status}): ${err.message}`);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!validateForm()) return;

  createBtn.disabled = true;

  try {
    const payload = {
      userId: Number(userInput.value),
      date: dateInput.value,
      time: timeSlotSelect.value,
      status: statusSelect.value,
      comment: commentInput.value
    };

    if (editingId !== null) {
      await updateShift(editingId, payload);
      showNotice("Запис оновлено");
      editingId = null;
      createBtn.textContent = "Додати";
    } else {
      await createShift(payload);
      showNotice("Запис створено");
    }

    form.reset();
    await loadShifts();
  } catch (error) {
    const err = error as ApiError;
    showNotice(`Помилка (${err.status}): ${err.message}`, true);
  } finally {
    createBtn.disabled = false;
  }
});

resetBtn.addEventListener("click", () => {
  form.reset();
  clearErrors();
  editingId = null;
  createBtn.textContent = "Додати";
  showNotice("");
});

loadShifts();