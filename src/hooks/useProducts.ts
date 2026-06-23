import { useState, useEffect } from 'react';
import type { Product, Step } from '../types';

export const useProducts = () => {
  const [steps, setSteps] = useState<Step[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:3000/steps')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch data');
        return res.json();
      })
      .then(data => {
        setSteps(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const getAllProducts = (): Product[] => {
    return steps.flatMap(step => step.products);
  };

  return {
    steps,
    loading,
    error,
    getAllProducts
  };
};