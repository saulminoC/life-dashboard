import { useState } from 'react';

// Recibimos una función "onSuccess" para avisar cuando terminemos
export function TransactionForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    type: 'expense', // Valor por defecto: Gasto
    category: '',
    amount: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // Enviamos los datos a PHP
    const response = await fetch('http://localhost:8000/api/finance/create.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      alert('¡Guardado!');
      setFormData({ type: 'expense', category: '', amount: '' }); // Limpiar form
      if (onSuccess) onSuccess(); // Avisar al padre para recargar la lista
    } else {
      alert('Error al guardar');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h3>Nueva Transacción</h3>
      
      <div style={{ display: 'flex', gap: '10px' }}>
        <select 
          value={formData.type} 
          onChange={e => setFormData({...formData, type: e.target.value})}
        >
          <option value="income">Ingreso (+)</option>
          <option value="expense">Gasto (-)</option>
        </select>

        <input 
          type="text" 
          placeholder="Categoría (ej. Tacos)" 
          value={formData.category}
          onChange={e => setFormData({...formData, category: e.target.value})}
          required 
        />

        <input 
          type="number" 
          placeholder="Monto" 
          value={formData.amount}
          onChange={e => setFormData({...formData, amount: e.target.value})}
          required 
        />
        
        <button type="submit">Agregar</button>
      </div>
    </form>
  );
}