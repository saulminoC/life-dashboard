import { useTransactions } from '../hooks/useTransactions';
import { TransactionForm } from './TransactionForm'; // <--- Importamos el formulario

export function TransactionList() {
  // Ahora extraemos también "refresh"
  const { transactions, loading, balance, refresh } = useTransactions();

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>💰 Mis Finanzas</h2>
      
      {/* 1. Ponemos el formulario arriba */}
      {/* Cuando se guarde exitosamente, ejecutamos refresh() */}
      <TransactionForm onSuccess={refresh} />

      {/* 2. Tarjeta de Balance */}
      <div style={{ 
          background: balance >= 0 ? '#d4edda' : '#f8d7da', 
          padding: '15px', 
          borderRadius: '8px',
          marginBottom: '20px'
      }}>
        <h3>Balance Total: ${balance.toFixed(2)}</h3>
      </div>

      {/* 3. Lista (Igual que antes) */}
      {loading ? <p>Cargando...</p> : (
        <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Categoría</th>
              <th>Monto</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.category}</td>
                <td style={{ 
                    color: t.type === 'income' ? 'green' : 'red',
                    fontWeight: 'bold' 
                }}>
                  {t.type === 'income' ? '+' : '-'}${t.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}