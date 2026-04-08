import { useFavorites } from '../hooks/useFavorites';
import { inventoryApi } from '../services/inventoryApi';

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  if (favorites.length === 0) return (
    <div className="flex flex-col items-center justify-center py-32 text-gray-400">
      <span className="text-6xl mb-4">🤍</span>
      <h2 className="text-2xl font-medium">Список улюблених порожній</h2>
      <p className="mt-2">Додайте щось цікаве з галереї!</p>
    </div>
  );

  return (
    <div className="p-8 animate-fadeIn">
      <h1 className="text-3xl font-black mb-10 tracking-tight text-gray-900">Обране</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {favorites.map(item => (
          <div key={item.id} className="group bg-white rounded-[32px] shadow-sm border p-4 relative hover:shadow-xl transition-all duration-500">
            {/* ВИПРАВЛЕНО: передаємо весь item */}
            <div className="aspect-[4/3] overflow-hidden rounded-[24px]">
               <img 
                src={inventoryApi.getPhotoUrl(item)} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                alt={item.inventory_name}
              />
            </div>
            
            <div className="mt-4 px-2">
              <h3 className="font-bold text-gray-800 text-lg truncate">{item.inventory_name}</h3>
              <p className="text-sm text-gray-500 mt-1 line-clamp-1">{item.description}</p>
            </div>

            <button 
              onClick={() => toggleFavorite(item)}
              className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-2.5 rounded-full shadow-lg text-red-500 hover:scale-110 active:scale-90 transition-all"
              title="Видалити з обраного"
            >
              ❤️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
