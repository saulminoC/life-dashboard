// src/features/habits/hooks/useHabits.js
import { useState, useEffect } from 'react';

export function useHabits() {
  const [habits, setHabits] = useState([]);

  // Cargar hábitos
  const fetchHabits = () => {
    fetch('http://localhost:8000/api/habits/read.php')
      .then(res => res.json())
      .then(data => setHabits(data));
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  // Función para marcar/desmarcar
  const toggleHabit = async (id, currentStatus) => {
    // 1. Actualización Optimista (Visualmente cambia YA, sin esperar al servidor)
    const newStatus = !currentStatus;
    setHabits(habits.map(h => h.id === id ? { ...h, completed: newStatus } : h));

    // 2. Enviar al backend
    await fetch('http://localhost:8000/api/habits/toggle.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ habit_id: id, status: newStatus })
    });
    
    // Opcional: Recargar para asegurar sincronía
    // fetchHabits(); 
  };

  return { habits, toggleHabit };
}