import { API_BASE_URL } from "./config";
import type { ApiError, CreateShiftDto, Shift } from "./dtos";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      signal: controller.signal
    });
  } catch (error: any) {
    throw {
      status: 0,
      message: error.name === "AbortError"
        ? "Запит перевищив час очікування"
        : "Помилка мережі або CORS",
      details: error.message
    } as ApiError;
  } finally {
    clearTimeout(timeoutId);
  }

  if (response.status === 204) {
    return null as T;
  }

  const text = await response.text();

  if (!response.ok) {
    let payload: any = null;

    try {
      payload = text ? JSON.parse(text) : null;
    } catch {}

    throw {
      status: response.status,
      message: payload?.message || payload?.title || "HTTP помилка",
      details: payload?.detail || text
    } as ApiError;
  }

  return (text ? JSON.parse(text) : null) as T;
}

export async function getShifts(): Promise<Shift[]> {
  const response = await request<{
    data: Shift[];
    meta: {
      count: number;
    };
  }>("/shifts");

  return response.data;
}

export function createShift(dto: CreateShiftDto): Promise<Shift> {
  return request<Shift>("/shifts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dto)
  });
}
export function updateShift(
  id: number,
  dto: CreateShiftDto
): Promise<Shift> {
  return request<Shift>(`/shifts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dto)
  });
}

export function deleteShift(id: number): Promise<void> {
  return request<void>(`/shifts/${id}`, {
    method: "DELETE"
  });
}