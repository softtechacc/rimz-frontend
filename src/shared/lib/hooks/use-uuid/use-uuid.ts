import { useState } from 'react';
import { createUUID } from './create-uuid';

type Output = [string, () => void];

export const useUUID = (length = 20): Output => {
    const [id, setId] = useState(createUUID(length));

    const refresh = () => setId(createUUID(length));

    return [id, refresh];
}