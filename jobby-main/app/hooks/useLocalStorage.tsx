import { useState, useEffect } from 'react';

function useLocalStorage<T>(key: string, initialValue: T) {
    const isClient = typeof window !== "undefined";

    const [storedValue, setStoredValue] = useState<T>(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.warn(`Error reading localStorage key “${key}”:`, error);
            return initialValue;
        }
    });

    const setValue = (value: T) => {
        try {
            const valueToStore = value;
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.warn(`Error setting localStorage key “${key}”:`, error);
        }
    };

    // Sync value across tabs
    useEffect(() => {
        if (!isClient) return;
        const handleStorage = (event: StorageEvent) => {
            if (event.key === key) {
                setStoredValue(event.newValue ? JSON.parse(event.newValue) : initialValue);
            }
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, [key, initialValue, isClient]);

    return [storedValue, setValue] as const;
}

export default useLocalStorage;
