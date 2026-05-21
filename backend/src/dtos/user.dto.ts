export interface CreateUserDto {
  name: string;
  email: string;
  role: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  role?: string;
}