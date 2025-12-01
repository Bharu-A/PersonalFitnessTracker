import { useEffect, useState } from 'react';
import { doc, setDoc, onSnapshot, collection } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { db, auth } from '../firebase';

export function useFirestoreSync(localData, setLocalData) {
    const [user, setUser] = useState(null);
    const [syncStatus, setSyncStatus] = useState('offline'); // offline, syncing, synced

    useEffect(() => {
        if (!auth) return;

        signInAnonymously(auth)
            .then((userCredential) => {
                setUser(userCredential.user);
                setSyncStatus('connected');
            })
            .catch((error) => {
                console.warn("Auth failed", error);
            });
    }, []);

    // 1. Listen for cloud changes and merge
    useEffect(() => {
        if (!user || !db) return;

        const colRef = collection(db, `users/${user.uid}/entries`);
        const unsubscribe = onSnapshot(colRef, (snapshot) => {
            const cloudData = {};
            snapshot.forEach(doc => {
                cloudData[doc.id] = doc.data().entry;
            });

            if (Object.keys(cloudData).length > 0) {
                // Simple merge: Cloud wins if conflict (or just merge keys)
                // Ideally we check timestamps, but for now we merge
                setLocalData(prev => {
                    const merged = { ...prev, ...cloudData };
                    // Only update if different to avoid loops
                    if (JSON.stringify(merged) !== JSON.stringify(prev)) {
                        console.log("Synced from cloud");
                        return merged;
                    }
                    return prev;
                });
            }
        });

        return () => unsubscribe();
    }, [user, setLocalData]);

    // 2. Push local changes to cloud
    // This is tricky to avoid loops. We usually call a specific "save" function.
    // But here we can expose a save function.

    const saveEntryToCloud = async (dateKey, entry) => {
        if (!user || !db) return;
        try {
            setSyncStatus('syncing');
            await setDoc(doc(db, `users/${user.uid}/entries`, dateKey), {
                entry,
                updatedAt: new Date().toISOString()
            });
            setSyncStatus('synced');
            setTimeout(() => setSyncStatus('connected'), 2000);
        } catch (e) {
            console.error("Cloud save failed", e);
            setSyncStatus('error');
        }
    };

    return { user, syncStatus, saveEntryToCloud };
}
