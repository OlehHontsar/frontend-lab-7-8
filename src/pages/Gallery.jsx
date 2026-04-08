import { useEffect, useState } from 'react';
import { inventoryApi } from '../services/inventoryApi';
import { useFavorites } from '../hooks/useFavorites'; // Додано хук улюблених

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const { toggleFavorite, isFav } = useFavorites(); // Підключаємо логіку сердечок

  useEffect(() => { 
    inventoryApi.getAll().then(setItems); 
  }, []);

  return (
    <div className="animate-fadeIn">
      <h1 className="text-4xl font-black mb-12 text-gray-900 tracking-tight">Каталог обладнання</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {items.map(item => (
          <div key={item.id} className="group bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 relative">
            
            {/* Кнопка Улюблені (ЛР 8) */}
            <button 
              onClick={(e) => { e.stopPropagation(); toggleFavorite(item); }}
              className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md p-2.5 rounded-full shadow-lg hover:scale-110 active:scale-90 transition-all"
            >
              <span className="text-xl">{isFav(item.id) ? '❤️' : '🤍'}</span>
            </button>

            {/* Зображення */}
            <div className="relative h-64 cursor-pointer overflow-hidden" onClick={() => setSelected(item)}>
              {/* ВИПРАВЛЕНО: передаємо весь об'єкт item */}
              <img 
                src={inventoryApi.getPhotoUrl(item)} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt={item.inventory_name}
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white/90 backdrop-blur-sm px-6 py-2.5 rounded-full font-bold text-sm shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  Швидкий перегляд
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-xl text-gray-800 leading-tight mb-2">{item.inventory_name}</h3>
              <p className="text-gray-400 text-sm line-clamp-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Модальне вікно (ЛР 8 - Quick View) */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xl flex items-center justify-center p-6 z-[100] animate-fadeIn" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-[3rem] max-w-2xl w-full p-10 relative shadow-2xl transform transition-all" onClick={e => e.stopPropagation()}>
            <button 
              className="absolute top-8 right-10 text-4xl text-gray-300 hover:text-black transition-colors" 
              onClick={() => setSelected(null)}
            >
              &times;
            </button>
            
            {/* ВИПРАВЛЕНО: передаємо весь об'єкт selected */}
            <img 
              src={inventoryApi.getPhotoUrl(selected)} 
              className="w-full h-80 object-cover rounded-[2rem] mb-8 shadow-2xl" 
              alt={selected.inventory_name}
            />
            
            <div className="space-y-4">
              <h2 className="text-4xl font-black text-gray-900 leading-tight">{selected.inventory_name}</h2>
              <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
              <p className="text-gray-500 text-xl leading-relaxed py-4">
                {selected.description || 'Опис відсутній для цього технічного засобу. Перевірте пізніше.'}
              </p>
            </div>

            <button 
              className="mt-10 w-full py-5 bg-gray-900 text-white rounded-[1.5rem] font-bold text-lg hover:bg-black hover:shadow-lg active:scale-[0.98] transition-all" 
              onClick={() => setSelected(null)}
            >
              ЗАКРИТИ ПЕРЕГЛЯД
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
