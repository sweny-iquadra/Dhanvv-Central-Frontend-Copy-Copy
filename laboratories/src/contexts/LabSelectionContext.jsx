import { createContext, useContext, useState, useEffect } from 'react';

const LabSelectionContext = createContext();

export const useLabSelection = () => {
    const context = useContext(LabSelectionContext);
    if (!context) {
        throw new Error('useLabSelection must be used within a LabSelectionProvider');
    }
    return context;
};

export const LabSelectionProvider = ({ children }) => {
    const [selectedLab, setSelectedLab] = useState(() => {
        const saved = localStorage.getItem('selectedLab');
        return saved ? JSON.parse(saved) : null;
    });

    useEffect(() => {
        if (selectedLab) {
            localStorage.setItem('selectedLab', JSON.stringify(selectedLab));
        } else {
            localStorage.removeItem('selectedLab');
        }
    }, [selectedLab]);

    const selectLab = (lab) => {
        setSelectedLab(lab);
    };

    const clearSelection = () => {
        setSelectedLab(null);
    };

    return (
        <LabSelectionContext.Provider value={{ selectedLab, selectLab, clearSelection }}>
            {children}
        </LabSelectionContext.Provider>
    );
};
