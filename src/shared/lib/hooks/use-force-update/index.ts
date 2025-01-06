import { useState } from 'react';

export const useForceUpdate = () => {
  const [counter, setCounter] = useState(1);

  const forceUpdate = () => setCounter(prev => prev + 1);

  return forceUpdate;
}