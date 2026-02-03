import type { IUser } from "../models/IUser";
import { makeAutoObservable, runInAction } from "mobx";
import AuthService from "../service/AuthService";
import type { AuthResponse } from "../models/AuthResponse";
import api from "../http"; // инстанс axios

export default class UserStore {
  user: IUser | null = null; // инициализация
  isAuth = false;
  isLoading = false; // лоадер для UI

  constructor() {
    makeAutoObservable(this);
  }

  // Приватный хелпер для обновления состояния
  private setAuthData(user: IUser | null, isAuth: boolean) {
    this.user = user;
    this.isAuth = isAuth;
  }

  async registration(email: string, password: string) {
  try {
    this.isLoading = true;
    const res = await AuthService.register(email, password); // Проверь имя и тут
    localStorage.setItem("token", res.data.accessToken);
    runInAction(() => {
      this.user = res.data.user;
      this.isAuth = true;
      this.isLoading = false;
    });
  } catch (e:any) {
    console.error("Registration error:", e.response?.data?.message || e.message);
    runInAction(() => this.isLoading = false);
  }
}


  async login(email: string, password: string) {
    try {
      this.isLoading = true;
      const res = await AuthService.login(email, password);
      localStorage.setItem("token", res.data.accessToken);
      runInAction(() => {
        this.setAuthData(res.data.user, true);
        this.isLoading = false;
      });
    } catch (e: any) {
      console.error("Login error:", e.response?.data?.message || e.message);
      runInAction(() => this.isLoading = false);
    }
  }

  async logout() {
    try {
      await AuthService.logout();
      localStorage.removeItem("token");
      runInAction(() => {
        this.setAuthData(null, false);
      });
    } catch (e) {
      console.error(e);
    }
  }

  async checkAuth() {
    try {
      this.isLoading = true;
      // Используем AuthService или настроенный api с интерцепторами
      const res = await api.get<AuthResponse>(`/user/refresh`);
      
      localStorage.setItem("token", res.data.accessToken);
      runInAction(() => {
        this.setAuthData(res.data.user, true);
        this.isLoading = false;
      });
    } catch (e) {
      console.error("Auth check failed");
      runInAction(() => {
        this.isLoading = false;
        this.isAuth = false;
      });
    }
  }
}
