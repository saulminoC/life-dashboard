import { useState, useEffect, useCallback } from 'react';

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Envolvemos la llamada en una función para poder reusarla
  const fetchTransactions = useCallback(() => {
    setLoading(true);
    fetch('http://localhost:8000/api/finance/read.php')
      .then(response => response.json())
      .then(data => {
        setTransactions(data);
        setLoading(false);
      })
      .catch(error => setLoading(false));
  }, []);

  // Llamamos a la función al inicio
  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Calculamos balance
  const balance = transactions.reduce((acc, item) => {
    return item.type === 'income' 
      ? acc + parseFloat(item.amount) 
      : acc - parseFloat(item.amount);
  }, 0);

  // ¡OJO AQUÍ! Devolvemos la función "fetchTransactions" como "refresh"
  return { transactions, loading, balance, refresh: fetchTransactions };
}