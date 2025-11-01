// /src/screens/SearchResults/SearchResults.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mockSearchProfessionals } from '../../constants/mockedProfessionals'; 
import ProfessionalCard from '../../components/service/ProfessionalCard';

const SearchResults = () => {
    const [searchParams] = useSearchParams();
    
    // Estado para os resultados e o status de carregamento
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Converte os parâmetros da URL em um objeto de filtros
    const filters = Object.fromEntries(searchParams.entries()); 

    const service = filters.service;
    const location = filters.location;
    const category = filters.category;

    // Define o texto de busca para exibição
    let searchTermDisplay = '';
    if (category) {
        searchTermDisplay = `Categoria: ${category.toUpperCase()}`;
    } else if (service || location) {
        searchTermDisplay = `Serviço: ${service || 'Qualquer'} ${location ? `em ${location}` : ''}`;
    } else {
        searchTermDisplay = 'Todos os Profissionais';
    }

    // Efeito para buscar os dados sempre que a URL (filtros) mudar
    useEffect(() => {
        const fetchResults = async () => {
            setIsLoading(true);
            setError(null);
            
            try {
                // Chama a função mockada com os filtros extraídos da URL
                const response = await mockSearchProfessionals(filters);
                setResults(response.data);
            } catch (err) {
                setError('Houve um erro ao carregar os resultados.');
                console.error(err);
                setResults([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchResults();
        
    }, [searchParams.toString()]); // Dependência: Roda sempre que a string de busca mudar

    return (
        <div style={{ maxWidth: '960px', margin: '40px auto', padding: '20px' }}>
            <h2>🔍 Resultados da Busca</h2>
            <p style={{ fontSize: '1.1em', marginBottom: '30px', color: '#333' }}>
                Exibindo **{isLoading ? '...' : results.length}** profissionais para: <strong>{searchTermDisplay}</strong>
            </p>

            {isLoading && (
                <div style={{ padding: '50px', textAlign: 'center' }}>Carregando Profissionais... ⚙️</div>
            )}
            
            {!isLoading && error && (
                <div style={{ padding: '20px', backgroundColor: '#fdd', color: 'red', borderRadius: '5px' }}>{error}</div>
            )}

            {!isLoading && results.length === 0 && !error && (
                <div style={{ padding: '50px', textAlign: 'center', border: '1px solid #ddd', borderRadius: '8px' }}>
                    Não encontramos nenhum profissional que corresponda à sua busca. 😔
                </div>
            )}

            {!isLoading && results.length > 0 && (
                <div className="professional-list">
                    {results.map((professional) => (
                        <ProfessionalCard key={professional.id} professional={professional} />
                    ))}
                </div>
            )}

        </div>
    );
};

export default SearchResults;