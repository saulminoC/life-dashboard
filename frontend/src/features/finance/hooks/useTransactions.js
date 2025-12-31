import { useState, useEffect, useCallback } from 'react';

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(() => {
    // ... (esto queda igual que antes)
    setLoading(true);
    fetch('http://localhost:8000/api/finance/read.php')
      .then(res => res.json())
      .then(data => {
        setTransactions(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // --- NUEVA FUNCIÓN ---
  const deleteTransaction = async (id) => {
    if(!window.confirm("¿Seguro que quieres borrar esto?")) return;

    await fetch('http://localhost:8000/api/finance/delete.php', {
      method: 'POST',
      body: JSON.stringify({ id }),
    });
    
    // Recargamos la lista automáticamente
    fetchTransactions(); 
  };
  // ---------------------

  const balance = transactions.reduce((acc, item) => {
    return item.type === 'income' 
      ? acc + parseFloat(item.amount) 
      : acc - parseFloat(item.amount);
  }, 0);

  // ¡Agregamos deleteTransaction al return!
  return { transactions, loading, balance, refresh: fetchTransactions, deleteTransaction };
}