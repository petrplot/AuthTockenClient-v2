// 1. Определяем доступные роли (защита от опечаток)
export type UserRole = 'ADMIN' | 'USER' | 'MODERATOR';

export interface IUser {
  readonly id: number;      // ID никогда не меняется фронтом
  email: string;
  role: UserRole;           // Теперь TS не даст написать role: 'user' (в нижнем регистре)
  isActivated?: boolean;    // Поле может быть опциональным, если бэк не всегда его шлет
}
