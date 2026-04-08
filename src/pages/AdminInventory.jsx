import { useEffect, useState } from 'react';
import { inventoryApi } from '../services/inventoryApi';

export default function AdminInventory() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  const load = () => inventoryApi.getAll().then(setItems);
  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('inventory_name', name);
    fd.append('description', desc);
    await inventoryApi.create(fd);
    setName(''); setDesc(''); load();
  };

  const handleDelete = async (id) => {
    if(confirm('Видалити?')) {
      await inventoryApi.delete(id);
      load();
    }
  };

  return (
    <div className="space-y-10">
      <section className="bg-gray-50 p-8 rounded-3xl border shadow-sm">
        <h2 className="text-xl font-bold mb-6">Додати новий інвентар</h2>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="Назва" value={name} onChange={e=>setName(e.target.value)} required />
          <input className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition" placeholder="Опис" value={desc} onChange={e=>setDesc(e.target.value)} />
          <button className="md:col-span-2 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition transform active:scale-95">
            ЗБЕРЕГТИ
          </button>
        </form>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-6">Список на складі</h2>
        <div className="overflow-hidden border rounded-2xl bg-white shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-gray-500 text-sm">
              <tr>
                <th className="p-4 font-medium">Прев'ю</th>
                <th className="p-4 font-medium">Назва</th>
                <th className="p-4 font-medium">Опис</th>
                <th className="p-4 text-right font-medium">Дії</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} className="border-b last:border-0 hover:bg-blue-50/30 transition">
                  <td className="p-4">
                    {/* Додано відображення фото */}
                    <img 
                      src={inventoryApi.getPhotoUrl(item)} 
                      alt={item.inventory_name} 
                      className="w-12 h-12 rounded-lg object-cover border"
                    />
                  </td>
                  <td className="p-4 font-semibold text-gray-700">{item.inventory_name}</td>
                  <td className="p-4 text-gray-500 text-sm truncate max-w-xs">{item.description}</td>
                  <td className="p-4 text-right">
                    <button 
                      onClick={() => handleDelete(item.id)} 
                      className="text-red-500 font-medium hover:text-red-700 transition"
                    >
                      Видалити
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
