import { useState, useEffect } from 'react';

const STORAGE_KEY = 'bharath_life_data_v2';

export function useLocalData() {
    const [data, setData] = useState(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch (e) {
            console.error("Failed to load local data", e);
            return {};
        }
    });

    const updateData = (newData) => {
        setData(newData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    };

    return [data, updateData];
}
