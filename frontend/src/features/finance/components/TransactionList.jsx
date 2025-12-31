// src/features/finance/components/TransactionList.jsx
import { useTransactions } from '../hooks/useTransactions';
import { TransactionForm } from './TransactionForm'; // <--- 1. Asegúrate de que esto esté importado

export function TransactionList() {
  const { transactions, loading, balance, refresh, deleteTransaction } = useTransactions();

  return (
    <div>
      {/* 1. Encabezado con el Balance */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h2>💰 Mis Finanzas</h2>
          <p style={{ color: '#6b7280', margin: 0 }}>Control de gastos e ingresos</p>
        </div>
        <div style={{ textAlign: 'right' }}>
           <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>Balance Actual</span>
           <div style={{ fontSize: '2rem', fontWeight: 'bold', color: balance >= 0 ? '#111827' : '#ef4444' }}>
             ${balance.toFixed(2)}
           </div>
        </div>
      </div>

      {/* 2. EL FORMULARIO (Aquí estaba el error, lo habíamos perdido) */}
      <div style={{ marginBottom: '30px', background: '#f9fafb', padding: '20px', borderRadius: '12px' }}>
        <TransactionForm onSuccess={refresh} />
      </div>

      {/* 3. La Tabla de Datos */}
      {loading ? <p>Cargando...</p> : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Categoría</th>
                <th style={{ textAlign: 'right' }}>Monto</th>
                <th style={{ width: '50px' }}></th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td style={{ color: '#6b7280', fontSize: '0.9rem' }}>{t.date}</td>
                  <td style={{ fontWeight: 500 }}>{t.category}</td>
                  <td style={{ textAlign: 'right' }}>
                    <span className={t.type === 'income' ? 'amount-pos' : 'amount-neg'}>
                      {t.type === 'income' ? '+' : '-'}${t.amount}
                    </span>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <button 
                      onClick={() => deleteTransaction(t.id)}
                      style={{ 
                        background: 'transparent', 
                        border: 'none', 
                        cursor: 'pointer', 
                        fontSize: '1.2rem',
                        opacity: 0.5,
                        transition: 'opacity 0.2s'
                      }}
                      title="Eliminar"
                      onMouseOver={(e) => e.target.style.opacity = 1}
                      onMouseOut={(e) => e.target.style.opacity = 0.5}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}