import { useHabits } from '../hooks/useHabits';

export function HabitTracker() {
  const { habits, toggleHabit } = useHabits();

  return (
    <div>
      <h2>🔥 Rutina Diaria</h2>
      <div className="habits-grid">
        {habits.map(habit => (
          <div 
            key={habit.id} 
            onClick={() => toggleHabit(habit.id, habit.completed)}
            className={`habit-card ${habit.completed ? 'completed' : ''}`}
          >
            <span>{habit.name}</span>
            {/* Checkbox visual solo, no interactuable directamente */}
            <div style={{ 
              width: 20, height: 20, 
              borderRadius: '50%', 
              border: '2px solid currentColor',
              background: habit.completed ? 'currentColor' : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
               {habit.completed && <span style={{color:'white', fontSize: 12}}>✓</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}