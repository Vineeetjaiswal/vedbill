import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const MACHINE_ID_KEY = 'machine_id';

export function useMachineId(): string {
  const [machineId, setMachineId] = useState<string | null>(null);

  useEffect(() => {
    let id = localStorage.getItem(MACHINE_ID_KEY);
    if (!id) {
      id = uuidv4();
      localStorage.setItem(MACHINE_ID_KEY, id);
    }
    setMachineId(id);
  }, []);

  // If you want to ensure a string is always returned
  return machineId || '';
} 