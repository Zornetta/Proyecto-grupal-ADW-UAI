import React, { useState } from 'react';
import './DrugSearch.css';

interface DrugData {
    openfda: {
        brand_name?: string[];
        generic_name?: string[];
    };
    purpose?: string[];
    indications_and_usage?: string[];
    warnings?: string[];
}

const DrugSearch: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [drugData, setDrugData] = useState<DrugData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;

        setLoading(true);
        setError('');
        setDrugData(null);

        try {
            const response = await fetch(
                `https://api.fda.gov/drug/label.json?search=openfda.brand_name:${encodeURIComponent(searchTerm)}&limit=1`
            );

            if (!response.ok) {
                throw new Error('No se encontraron resultados para este medicamento.');
            }

            const data = await response.json();

            if (data.results && data.results.length > 0) {
                setDrugData(data.results[0]);
            } else {
                setError('No se encontró información para este medicamento.');
            }
        } catch {
            setError('Error al buscar el medicamento. Verifique el nombre e intente nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="drug-search-container">
            <div className="drug-search-header">
                <h1 className="drug-search-title">Buscador de Medicamentos</h1>
                <p className="drug-search-subtitle">Consulta información oficial de la FDA</p>
            </div>

            <form onSubmit={handleSearch} className="search-box">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Ingrese nombre del medicamento (ej: Ibuprofen)"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="search-button" disabled={loading}>
                    {loading ? 'Buscando...' : 'Buscar'}
                </button>
            </form>

            {error && <div className="error-message">{error}</div>}

            {drugData && (
                <div className="drug-result-card">
                    <h2 className="drug-name">
                        {drugData.openfda?.brand_name?.[0] || searchTerm}
                        {drugData.openfda?.generic_name?.[0] && (
                            <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginLeft: '10px', fontWeight: 'normal' }}>
                                ({drugData.openfda.generic_name[0]})
                            </span>
                        )}
                    </h2>

                    {drugData.purpose && (
                        <div className="drug-info-section">
                            <span className="drug-info-label">Propósito</span>
                            <p className="drug-info-content">{drugData.purpose[0]}</p>
                        </div>
                    )}

                    {drugData.indications_and_usage && (
                        <div className="drug-info-section">
                            <span className="drug-info-label">Indicaciones</span>
                            <p className="drug-info-content">{drugData.indications_and_usage[0]}</p>
                        </div>
                    )}

                    {drugData.warnings && (
                        <div className="drug-info-section">
                            <span className="drug-info-label">Advertencias</span>
                            <p className="drug-info-content">{drugData.warnings[0]}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DrugSearch;
