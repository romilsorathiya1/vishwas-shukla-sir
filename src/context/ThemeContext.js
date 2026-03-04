'use client';
import { createContext, useContext, useCallback, useSyncExternalStore } from 'react';

const ThemeContext = createContext({ theme: 'dark', toggleTheme: () => { } });

function getSnapshot() {
    return localStorage.getItem('theme') || 'dark';
}

function getServerSnapshot() {
    return 'dark';
}

function subscribe(callback) {
    window.addEventListener('storage', callback);
    return () => window.removeEventListener('storage', callback);
}

export function ThemeProvider({ children }) {
    const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const toggleTheme = useCallback(() => {
        const next = theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('theme', next);
        document.documentElement.setAttribute('data-theme', next);
        window.dispatchEvent(new Event('storage'));
    }, [theme]);

    // Keep data-theme in sync
    if (typeof window !== 'undefined') {
        document.documentElement.setAttribute('data-theme', theme);
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
