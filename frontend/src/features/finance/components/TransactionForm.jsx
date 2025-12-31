import { useState } from 'react';

export function TransactionForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    type: 'expense',
    category: '',
    amount: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:8000/api/finance/create.php', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    if (response.ok) {
      setFormData({ type: 'expense', category: '', amount: '' });
      if (onSuccess) onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr auto', gap: '10px' }}>
      <select 
        value={formData.type} 
        onChange={e => setFormData({...formData, type: e.target.value})}
      >
        <option value="income">Ingreso (+)</option>
        <option value="expense">Gasto (-)</option>
      </select>

      <input 
        type="text" 
        placeholder="¿En qué gastaste?" 
        value={formData.category}
        onChange={e => setFormData({...formData, category: e.target.value})}
        required 
      />

      <input 
        type="number" 
        placeholder="$0.00" 
        value={formData.amount}
        onChange={e => setFormData({...formData, amount: e.target.value})}
        required 
      />
      
      <button type="submit" className="btn">
        Agregar
      </button>
    </form>
  );
}