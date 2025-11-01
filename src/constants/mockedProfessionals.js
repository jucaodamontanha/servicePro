

export const MOCKED_PROFESSIONALS = [
    {
        id: 'joao-silva-123',
        name: 'João Silva',
        title: 'Eletricista Residencial',
        rating: 4.8,
        reviewsCount: 45,
        location: 'Sorocaba',
        category: 'reformas',
    },
    {
        id: 'ana-sousa-456',
        name: 'Ana Sousa',
        title: 'Professora de Inglês',
        rating: 4.9,
        reviewsCount: 120,
        location: 'Votorantim',
        category: 'aulas',
    },
    {
        id: 'marcos-pereira-789',
        name: 'Marcos Pereira',
        title: 'Jardinagem e Paisagismo',
        rating: 4.2,
        reviewsCount: 15,
        location: 'Sorocaba',
        category: 'domesticos',
    },
    // Adicione mais dados para simular uma lista maior
];

// Função que simula a chamada à API com um pequeno atraso (para simular loading)
export const mockSearchProfessionals = (filters) => {
    return new Promise(resolve => {
        setTimeout(() => {
            let results = MOCKED_PROFESSIONALS;

            // Simula o filtro (muito simplificado)
            if (filters.category) {
                results = results.filter(p => p.category === filters.category);
            }
            if (filters.service || filters.location) {
                const term = (filters.service || '').toLowerCase();
                const loc = (filters.location || '').toLowerCase();
                
                results = results.filter(p => 
                    (p.title.toLowerCase().includes(term) || p.name.toLowerCase().includes(term)) &&
                    (p.location.toLowerCase().includes(loc))
                );
            }

            resolve({ data: results });
        }, 800); // 800ms de atraso para ver o 'Carregando'
    });
};