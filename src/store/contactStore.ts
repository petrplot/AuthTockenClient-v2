import { makeAutoObservable, runInAction } from "mobx";
import ContactService from "../service/ContactService";
import type { IContact } from "../models/IContact";

export default class ContactStore {
  contacts: IContact[] = [];
  isLoading = false;
  searchQuery = ""; // Новое поле для поиска

  constructor() {
    makeAutoObservable(this);
  }

  // Сеттер для поиска
  setSearchQuery(query: string) {
    this.searchQuery = query;
  }

  setContacts(contacts: IContact[]) {
  this.contacts = contacts;
}

  // Computed: автоматически фильтрует и сортирует список
  get filteredContacts() {
    const normalizedQuery = this.searchQuery.toLowerCase().trim();
    
    // Сначала фильтруем, потом сортируем
    return this.contacts
      .filter(contact => 
        contact.name.toLowerCase().includes(normalizedQuery) || 
        contact.phone.includes(normalizedQuery)
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  get count() {
    return this.filteredContacts.length;
  }

  // Метод для очистки стора (вызывай его при Logout в Header)
  clearStore() {
    this.contacts = [];
    this.searchQuery = "";
  }

// Внутри класса ContactStore
async createContact(name: string, phone: string, userId: number) {
  try {
    // Вызов сервиса
    const res = await ContactService.createContact(name, phone, userId);
    
    // Обновление стейта строго в runInAction
    runInAction(() => {
      this.contacts.push(res.data);
    });
    
    console.log("Контакт успешно добавлен в стор");
  } catch (e) {
    console.error("Ошибка при создании контакта в сторе:", e);
    throw e; // Пробрасываем ошибку, чтобы компонент мог её обработать
  }
}


async deleteContact(id: number) {
  try {
    // 1. Вызываем сервис для удаления на бэкенде
    await ContactService.deleteContact(id);
    
    // 2. Обновляем стейт в runInAction
    runInAction(() => {
      this.contacts = this.contacts.filter(c => c.id !== id);
    });
    
    console.log("Контакт успешно удален");
  } catch (e) {
    console.error("Ошибка при удалении контакта:", e);
  }
}

 
async updateContact(name: string, phone: string, id: number) {
  try {
    const res = await ContactService.updateContact(name, phone, id);
    runInAction(() => {
      // Ищем индекс контакта и обновляем его данными с сервера
      const index = this.contacts.findIndex(c => c.id === id);
      if (index !== -1) {
        this.contacts[index] = res.data;
      }
    });
  } catch (e) {
    console.error("Ошибка при обновлении контакта:", e);
  }
}

  
  async getContacts(userId: number) {
    try {
      this.isLoading = true;
      const res = await ContactService.getContacts(userId);
      runInAction(() => {
        this.contacts = res.data;
        this.isLoading = false;
      });
    } catch (e) {
      console.error("Ошибка загрузки:", e);
      runInAction(() => (this.isLoading = false));
    }
  }
}
