import "./style.css";

import {
  createShift,
  deleteShift,
  getShiftComments,
  getShiftStats,
  getShifts,
  getShiftsWithUsers,
  getStatsSummary,
  getUsers,
  updateShift
} from "./apiClient";
import type { ApiError } from "./dtos";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <h1>Сервіс чергувань у лабораторії</h1> 
  <h2>Додати чергування</h2>

  <p id="notice"></p>
  <p id="listStatus"></p>

  <section class="endpoint-panel">
    <h2>Перевірка API</h2>

    <div class="endpoint-buttons">
      <button type="button" id="usersBtn">Користувачі</button>
      <button type="button" id="shiftsBtn">Чергування</button>
      <button type="button" id="withUsersBtn">Чергування з користувачами</button>
      <button type="button" id="statsBtn">Статистика чергувань</button>
      <button type="button" id="commentsBtn">Коментарі</button>
      <button type="button" id="summaryBtn">Загальна статистика</button>
    </div>

    <div id="endpointResult"></div>
  </section>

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
            <th>#</th>
            <th>Дата</th>
            <th>Час</th>
            <th>Користувач</th>
            <th>Коментар</th>
            <th>Статус</th>
            <th>Дії</th>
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

const usersBtn = document.querySelector<HTMLButtonElement>("#usersBtn")!;
const shiftsBtn = document.querySelector<HTMLButtonElement>("#shiftsBtn")!;
const withUsersBtn = document.querySelector<HTMLButtonElement>("#withUsersBtn")!;
const statsBtn = document.querySelector<HTMLButtonElement>("#statsBtn")!;
const commentsBtn = document.querySelector<HTMLButtonElement>("#commentsBtn")!;
const summaryBtn = document.querySelector<HTMLButtonElement>("#summaryBtn")!;
const endpointResult = document.querySelector<HTMLDivElement>("#endpointResult")!;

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

function showEndpointTable(title: string, data: unknown): void {
  endpointResult.innerHTML = `<h3>${title}</h3>`;

  const rows = Array.isArray(data) ? data : [data];

  if (!rows.length || rows[0] == null) {
    endpointResult.innerHTML += "<p>Немає даних</p>";
    return;
  }

  const normalizedRows: Record<string, unknown>[] = rows.map((row) => {
    if (typeof row === "object" && row !== null) {
      return row as Record<string, unknown>;
    }

    return { value: row };
  });

  const keys = Array.from(
    new Set(normalizedRows.flatMap((row) => Object.keys(row)))
  );

  let html = "<table border='1'><thead><tr>";

  keys.forEach((key) => {
    html += `<th>${key}</th>`;
  });

  html += "</tr></thead><tbody>";

  normalizedRows.forEach((row) => {
    html += "<tr>";

    keys.forEach((key) => {
      const value = row[key];

      html += `<td>${
        value === null || value === undefined
          ? ""
          : typeof value === "object"
            ? JSON.stringify(value)
            : String(value)
      }</td>`;
    });

    html += "</tr>";
  });

  html += "</tbody></table>";
  endpointResult.innerHTML += html;
}

function showEndpointError(title: string, error: unknown): void {
  const err = error as ApiError;

  showEndpointTable(title, [
    {
      status: err.status ?? "unknown",
      message: err.message ?? "Помилка",
      details: err.details ?? ""
    }
  ]);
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

const editBtn = document.createElement("button");
editBtn.className = "editBtn";
editBtn.dataset.editId = String(item.id);
editBtn.textContent = "Редагувати";

const deleteBtn = document.createElement("button");
deleteBtn.className = "delbtn";
deleteBtn.dataset.id = String(item.id);
deleteBtn.textContent = "Видалити";

actionsTd.append(editBtn, deleteBtn);

tr.append(numberTd, dateTd, timeTd, userTd, commentTd, statusTd, actionsTd);

tbody.appendChild(tr);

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

usersBtn.addEventListener("click", async () => {
  try {
    showEndpointTable("Користувачі", await getUsers());
  } catch (error) {
    showEndpointError("Користувачі", error);
  }
});

shiftsBtn.addEventListener("click", async () => {
  try {
    showEndpointTable("Список чергувань", await getShifts());
  } catch (error) {
    showEndpointError("Список чергувань", error);
  }
});



withUsersBtn.addEventListener("click", async () => {
  try {
    showEndpointTable("Чергування з користувачами", await getShiftsWithUsers());
  } catch (error) {
    showEndpointError("Чергування з користувачами", error);
  }
});

statsBtn.addEventListener("click", async () => {
  try {
    showEndpointTable("Статистика чергувань", await getShiftStats());
  } catch (error) {
    showEndpointError("Статистика чергувань", error);
  }
});

commentsBtn.addEventListener("click", async () => {
  try {
    showEndpointTable("Коментарі", await getShiftComments());
  } catch (error) {
    showEndpointError("Коментарі", error);
  }
});

summaryBtn.addEventListener("click", async () => {
  try {
    const result = await getStatsSummary();

    endpointResult.innerHTML = `
      <h3>Загальна статистика</h3>

      <table border="1">
        <thead>
          <tr>
            <th>Показник</th>
            <th>Значення</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Користувачів</td>
            <td>${result.data.usersCount}</td>
          </tr>
          <tr>
            <td>Чергувань</td>
            <td>${result.data.shiftsCount}</td>
          </tr>
          <tr>
            <td>Коментарів</td>
            <td>${result.data.commentsCount}</td>
          </tr>
          <tr>
            <td>Запланованих</td>
            <td>${result.data.plannedShifts}</td>
          </tr>
          <tr>
            <td>Виконаних</td>
            <td>${result.data.completedShifts}</td>
          </tr>
          <tr>
            <td>Скасованих</td>
            <td>${result.data.cancelledShifts}</td>
          </tr>
        </tbody>
      </table>
    `;
  } catch (error) {
    showEndpointError("Загальна статистика", error);
  }
});

loadShifts();