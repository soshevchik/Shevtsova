import type { ApiError, Shift } from "./dtos";

export function showNotice(text: string, isError = false): void {
  const el = document.querySelector<HTMLDivElement>("#notice")!;
  el.textContent = text;
  el.style.color = isError ? "crimson" : "green";

  setTimeout(() => {
    el.textContent = "";
  }, 4000);
}

export function renderListStatus(
  status: "loading" | "success" | "empty" | "error",
  error?: ApiError
): void {
  const el = document.querySelector<HTMLDivElement>("#listStatus")!;

  if (status === "loading") {
    el.textContent = "Завантаження...";
  } else if (status === "empty") {
    el.textContent = "Поки що немає записів.";
  } else if (status === "error") {
    el.textContent = `Помилка (${error?.status}): ${error?.message}`;
  } else {
    el.textContent = "";
  }
}

export function renderShifts(
  shifts: Shift[],
  onDelete: (id: number) => void
): void {
  const container = document.querySelector<HTMLDivElement>("#listContainer")!;
  container.innerHTML = "";

  for (const shift of shifts) {
    const card = document.createElement("div");
    card.className = "shift-card";

    card.innerHTML = `
      <b>Чергування #${shift.id}</b>
      <p>Користувач: ${shift.userId}</p>
      <p>Дата: ${shift.date}</p>
      <p>Час: ${shift.time}</p>
      <p>Статус: ${shift.status}</p>
      <p>Коментар: ${shift.comment || "—"}</p>
      <button class="delete-btn">Видалити</button>
    `;

    const button = card.querySelector<HTMLButtonElement>(".delete-btn")!;
    button.addEventListener("click", () => onDelete(shift.id));

    container.appendChild(card);
  }
}