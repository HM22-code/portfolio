import { useState, useEffect } from 'react';

function useDarkTheme() {
    const [isDark, setIsDark] = useState<boolean>(() => {
        const saved = localStorage.getItem('theme');
        if (saved !== null) {
            return saved === 'dark';
        }
        // Mode sombre par défaut pour l'expérience rétrofuturiste
        return true;
    });

    useEffect(() => {
        if (isDark) {
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    const toggleDarkTheme = (): void => {
        setIsDark((prev) => !prev);
    };

    return { isDark, toggleDarkTheme };
}

export default useDarkTheme;