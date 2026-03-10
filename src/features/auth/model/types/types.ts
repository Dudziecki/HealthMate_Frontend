export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthSuccessResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  email: string;
  phone: string;
  first_name: string;
  last_name: string;
  [key: string]: unknown;
}

export type RegisterResponse = AuthSuccessResponse | { message: string };

export interface LogoutResponse {
  message: string;
}

export type SetCredentialsPayload = {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
};
