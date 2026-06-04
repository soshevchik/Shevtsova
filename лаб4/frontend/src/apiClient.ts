import { API_BASE_URL } from "./config";
import type { ApiError, CreateShiftDto, Shift } from "./dtos";

export type ShiftStats = {
  status: string;
  count: number;
};

export type ShiftWithUser = Shift & {
  userName?: string;
  username?: string;
  userEmail?: string;
};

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
      message:
        error.name === "AbortError"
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

export function getShiftById(id: number): Promise<Shift> {
  return request<Shift>(`/shifts/${id}`, {
    headers: {
      "X-Demo-UserId": "1"
    }
  });
}

export async function getShiftsWithUsers(): Promise<ShiftWithUser[]> {
  const response = await request<{
    items: ShiftWithUser[];
  }>("/shifts/with-users");

  return response.items;
}

export async function getShiftStats(): Promise<ShiftStats[]> {
  const response = await request<{
    items: ShiftStats[];
  }>("/shifts/stats");

  return response.items;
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

export function updateShift(id: number, dto: CreateShiftDto): Promise<Shift> {
  return request<Shift>(`/shifts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dto)
  });
}

export function patchShift(
  id: number,
  dto: Partial<CreateShiftDto>
): Promise<Shift> {
  return request<Shift>(`/shifts/${id}`, {
    method: "PATCH",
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
export type UserDto = {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
};

export type ShiftCommentDto = {
  id: number;
  shiftId: number;
  text?: string;
  comment?: string;
  author?: string;
  createdAt?: string;
  updatedAt?: string | null;
};

export type SummaryDto = {
  data: {
    usersCount: number;
    shiftsCount: number;
    commentsCount: number;
    plannedShifts: number;
    completedShifts: number;
    cancelledShifts: number;
  };
  meta: {
    description: string;
  };
};

// GET /api/v1/users
export async function getUsers(): Promise<UserDto[]> {
  const response = await request<{
    items?: UserDto[];
    data?: UserDto[];
  }>("/users");

  return response.items ?? response.data ?? [];
}

// GET /api/v1/shift-comments
export async function getShiftComments(): Promise<ShiftCommentDto[]> {
  const response = await request<{
    items?: ShiftCommentDto[];
    data?: ShiftCommentDto[];
  }>("/shift-comments");

  return response.items ?? response.data ?? [];
}

// GET /api/v1/stats/summary
export function getStatsSummary(): Promise<SummaryDto> {
  return request<SummaryDto>("/stats/summary");
}

// GET /api/v1/demo/sqli-search?q=test
export async function getSqliDemo(q = ""): Promise<any[]> {
  const response = await request<{
    data: any[];
    meta: {
      count: number;
      warning?: string;
    };
  }>(`/demo/sqli-search?q=${encodeURIComponent(q)}`);

  return response.data;
}