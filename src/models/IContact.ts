export interface IContact {
  readonly id: number;      // Чтобы случайно не перезаписать в коде
  readonly userId: number; 
  name: string;
  phone: string;
}

// Понадобится для формы создания, где ID еще не существует
export type CreateContactDto = Omit<IContact, 'id' | 'userId'>;
