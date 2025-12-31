import { TransactionList } from './features/finance/components/TransactionList';
import { HabitTracker } from './features/habits/components/HabitTracker';
import { WeightChart } from './features/weight/components/WeightChart'; // <--- Importar

function App() {
  return (
    <div className="container">
      <h1>LifeOS Dashboard 🚀</h1>
      
      {/* Grid Superior: Hábitos y Peso */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', marginBottom: '24px' }}>
        
        <section className="card">
          <HabitTracker />
        </section>

        <section className="card">
          <WeightChart />
        </section>

      </div>

      {/* Sección Inferior: Finanzas (ocupa todo el ancho) */}
      <section className="card">
        <TransactionList />
      </section>
    </div>
  );
}

export default App;