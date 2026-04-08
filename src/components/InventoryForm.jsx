import { useState } from 'react';

export default function InventoryForm({ item, onSave, onCancel }) {
  const [name, setName] = useState(item?.inventory_name || '');
  const [desc, setDesc] = useState(item?.description || '');
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('inventory_name', name);
    formData.append('description', desc);
    if (file) formData.append('photo', file);
    onSave(formData, { inventory_name: name, description: desc }, file);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white border rounded-xl shadow-inner space-y-3">
      <input className="w-full p-2 border rounded" placeholder="Назва" value={name} onChange={e=>setName(e.target.value)} required />
      <textarea className="w-full p-2 border rounded" placeholder="Опис" value={desc} onChange={e=>setDesc(e.target.value)} />
      <input type="file" onChange={e => setFile(e.target.files[0])} className="text-xs" />
      <div className="flex gap-2">
        <button type="submit" className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm">Зберегти</button>
        <button type="button" onClick={onCancel} className="text-gray-500 text-sm">Скасувати</button>
      </div>
    </form>
  );
}
