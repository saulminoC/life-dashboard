import { useState, useEffect } from 'react';

export function useWeight() {
  const [logs, setLogs] = useState([]);
  const [currentWeight, setCurrentWeight] = useState(0);

  const fetchWeight = () => {
    fetch('http://localhost:8000/api/weight/read.php')
      .then(res => res.json())
      .then(data => {
        setLogs(data);
        // El último registro es tu peso actual
        if (data.length > 0) {
            setCurrentWeight(data[data.length - 1].weight);
        }
      });
  };

  useEffect(() => {
    fetchWeight();
  }, []);

  const addWeight = async (weight) => {
    await fetch('http://localhost:8000/api/weight/create.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weight }),
    });
    fetchWeight(); // Recargar gráfica
  };

  return { logs, currentWeight, addWeight };
}