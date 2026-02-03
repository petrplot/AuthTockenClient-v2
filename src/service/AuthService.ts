import _api from "../http/index";
import type { AxiosResponse } from "axios";
import type { AuthResponse } from "../models/AuthResponse";

export default class AuthService {
  static async login(email: string, password: string): Promise<AxiosResponse<AuthResponse>> {
    return _api.post<AuthResponse>("/user/login", { email, password });
  }

  static async register(email: string, password: string): Promise<AxiosResponse<AuthResponse>> {
    // Проверь эндпоинт: обычно /registration или /register
    return _api.post<AuthResponse>("/user/reg", { email, password });
  }

  static async logout(): Promise<AxiosResponse> {
    return _api.post("/user/logout");
  }
}

