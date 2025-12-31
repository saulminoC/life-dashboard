import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useWeight } from '../hooks/useWeight';

export function WeightChart() {
  const { logs, currentWeight, addWeight } = useWeight();
  const [newWeight, setNewWeight] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newWeight) return;
    addWeight(newWeight);
    setNewWeight('');
  };

  return (
    <div style={{ height: '100%' }}>
      {/* Cabecera con Peso Actual */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
            <h2>⚖️ Progreso de Peso</h2>
            <p style={{ color: '#6b7280' }}>Meta: Body Recomposition</p>
        </div>
        <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>Peso Actual</span>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4f46e5' }}>
                {currentWeight} kg
            </div>
        </div>
      </div>

      {/* Gráfico (Responsive) */}
      <div style={{ width: '100%', height: 300, marginBottom: '20px' }}>
        <ResponsiveContainer>
          <LineChart data={logs}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis 
                dataKey="date" 
                tick={{fontSize: 12, fill: '#9ca3af'}} 
                tickFormatter={(str) => str.slice(5)} // Muestra solo MM-DD
            />
            <YAxis 
                domain={['dataMin - 1', 'dataMax + 1']} // Auto-escala para que se vea bien la curva
                tick={{fontSize: 12, fill: '#9ca3af'}} 
            />
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
            />
            <Line 
                type="monotone" 
                dataKey="weight" 
                stroke="#6366f1" 
                strokeWidth={3} 
                dot={{ r: 4, fill: '#6366f1' }} 
                activeDot={{ r: 8 }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Formulario Rápido */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', background: '#f9fafb', padding: '15px', borderRadius: '12px' }}>
        <input 
            type="number" 
            step="0.1" 
            placeholder="Peso de hoy (kg)" 
            value={newWeight}
            onChange={(e) => setNewWeight(e.target.value)}
            style={{ background: 'white' }}
        />
        <button type="submit" className="btn">Registrar</button>
      </form>
    </div>
  );
}