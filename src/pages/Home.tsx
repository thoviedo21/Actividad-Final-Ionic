// src/pages/Home.tsx
import React, { useState, useEffect } from 'react';
import { createItem, getItems, updateItem, deleteItem } from '../services/firestoreService';

const Home: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [newItem, setNewItem] = useState("");
  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Obtener items al cargar el componente
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const fetchedItems = await getItems();
    setItems(fetchedItems);
  };

  const handleAddItem = async () => {
    if (newItem.trim() !== "") {
      await createItem({ name: newItem });
      setNewItem("");
      fetchItems();
    }
  };

  const handleUpdateItem = async (id: string) => {
    if (editingItem && editingItem.name.trim() !== "") {
      await updateItem(id, { name: editingItem.name });
      setEditingItem(null);
      fetchItems();
    }
  };

  const handleDeleteItem = async (id: string) => {
    await deleteItem(id);
    fetchItems();
  };

  return (
    <div>
      <h1>WelcomePage</h1>
      <h1>CRUD con Firestore</h1>

      <div>
        <input
          type="text"
          placeholder="Nuevo Item"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button onClick={handleAddItem}>Agregar</button>
      </div>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {editingItem?.id === item.id ? (
              <>
                <input
                  type="text"
                  value={editingItem.name}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, name: e.target.value })
                  }
                />
                <button onClick={() => handleUpdateItem(item.id)}>Guardar</button>
              </>
            ) : (
              <>
                <span>{item.name}</span>
                <button onClick={() => setEditingItem(item)}>Editar</button>
              </>
            )}
            <button onClick={() => handleDeleteItem(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
