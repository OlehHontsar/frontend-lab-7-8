

// Тимчасова база даних у пам'яті
let mockData = [
  {
    id: 1,
    inventory_name: "Ноутбук Dell",
    description: "Потужна робоча станція",
    photoPath: "public/laptop.png"
  },
  {
    id: 2,
    inventory_name: "Монітор LG",
    description: "4K IPS дисплей",
    photoPath: "public/monitor.png"
  }
];

export const inventoryApi = {
  // Отримати всі товари
  getAll: () => Promise.resolve([...mockData]),

  // Отримати один товар за ID
  getOne: (id) => Promise.resolve(mockData.find(i => i.id === parseInt(id))),

  // Створення нового товару (ЛР 7)
  create: (formData) => {
    const name = formData.get('inventory_name');
    const newItem = {
      id: Date.now(),
      inventory_name: name,
      description: formData.get('description'),
      photoPath: "public/new.product.png"
    };
    mockData.push(newItem);
    return Promise.resolve(newItem);
  },


  // Видалення товару (ЛР 7)
  delete: (id) => {
    mockData = mockData.filter(i => i.id !== id);
    return Promise.resolve();
  },

  // Універсальний метод для отримання URL фото (ЛР 8)
  getPhotoUrl: (item) => {
    // 1. Перевірка: якщо є робоче зовнішнє посилання
    if (item.photoPath && item.photoPath !== "#" && item.photoPath.startsWith('http')) {
      return item.photoPath;
    }

    // 2. Перевірка: якщо є шлях до локального файлу (наприклад, public/laptop.png)
    if (item.photoPath && item.photoPath.startsWith('public/')) {
      // Vite та більшість збірок бачать файли в public від кореня "/"
      return item.photoPath.replace('public/', '/');
    }

    // 3. ВЛАСНА ЗАГЛУШКА: якщо інтернету немає або фото не вказано
    return "public/no-image.png";
  }

};
