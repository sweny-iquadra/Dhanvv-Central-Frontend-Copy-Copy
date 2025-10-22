import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const PharmacySelectionContext = createContext();

export const usePharmacySelection = () => {
    const context = useContext(PharmacySelectionContext);
    if (!context) {
        throw new Error('usePharmacySelection must be used within a PharmacySelectionProvider');
    }
    return context;
};

export const PharmacySelectionProvider = ({ children }) => {
    const [selectedPharmacy, setSelectedPharmacy] = useState(null);

    const selectPharmacy = useCallback((pharmacy) => {
        setSelectedPharmacy(pharmacy);
    }, []);

    const clearSelection = useCallback(() => {
        setSelectedPharmacy(null);
    }, []);

    const value = useMemo(
        () => ({ selectedPharmacy, selectPharmacy, clearSelection }),
        [selectedPharmacy, selectPharmacy, clearSelection]
    );

    return (
        <PharmacySelectionContext.Provider value={value}>
            {children}
        </PharmacySelectionContext.Provider>
    );
};
