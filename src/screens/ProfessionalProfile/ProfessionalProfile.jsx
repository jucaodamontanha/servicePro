import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PROFESSIONAL_DATA } from '../../constants/professionalData';
import { ROUTES } from '../../constants/routes';
import Tabs from '../../components/common/Tabs/Tabs';
import Button from '../../components/common/Button/Button';

// Componentes internos para as abas
const AboutTab = ({ data }) => (
    <div style={{ lineHeight: '1.6' }}>
        <p>{data.description}</p>
        <div style={{ display: 'flex', alignItems: 'center', margin: '15px 0' }}>
            <span style={{ fontSize: '24px', color: '#ffc107', marginRight: '10px' }}>⭐</span>
            <span style={{ fontSize: '1.5em', fontWeight: 'bold' }}>{data.rating}</span>
            <span style={{ marginLeft: '5px', color: '#555' }}>({data.reviewsCount} avaliações)</span>
        </div>
        
        <h4>Portfólio / Serviços</h4>
        <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
            {data.services.map((service, index) => (
                <li key={index}>{service}</li>
            ))}
        </ul>
        {/* Aqui você renderizaria as imagens do Portfólio */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            {data.portfolio.map((img, index) => (
                <div key={index} style={{ width: '150px', height: '100px', backgroundColor: '#eee', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '12px' }}>
                    

[Image of {index + 1}]

                </div>
            ))}
        </div>
    </div>
);

const ReviewsTab = ({ data }) => (
    <div>
        <h3>Avaliações de Clientes ({data.reviewsCount})</h3>
        {data.reviews.map(review => (
            <div key={review.id} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
                <strong>{review.user}</strong> - <span style={{ color: '#ffc107' }}>{'⭐'.repeat(Math.floor(review.rating))}</span>
                <p style={{ margin: '5px 0' }}>"{review.comment}"</p>
            </div>
        ))}
    </div>
);

const LocationTab = ({ data }) => (
    <div>
        <h4>Local de Atendimento</h4>
        <p>Atende na região: **{data.location}**</p>
        <div style={{ height: '300px', backgroundColor: '#f0f0f0', display: 'flex', justifyContent: 'center', alignItems: 'center', border: '1px solid #ccc', marginTop: '10px' }}>
            
        </div>
    </div>
);


const ProfessionalProfile = () => {
    // Captura o ID da URL. Ex: '/perfil/joao-silva-123'
    const { id } = useParams();
    const navigate = useNavigate();

    // Em uma aplicação real, você faria um fetch(id) aqui
    const professional = PROFESSIONAL_DATA; // Usando dados simulados por enquanto

    if (!professional) {
        return <h1>Profissional não encontrado!</h1>;
    }
    
    // Função para navegar para a tela de contato
    const handleContactClick = () => {
        // Redireciona para a tela de contato, passando o ID do profissional
        navigate(ROUTES.CONTACT_FORM.replace(':id', professional.id));
    };

    const tabData = [
        { key: 'about', title: 'Sobre / Serviços', content: <AboutTab data={professional} /> },
        { key: 'reviews', title: 'Avaliações', content: <ReviewsTab data={professional} /> },
        { key: 'location', title: 'Localização e Contato', content: <LocationTab data={professional} /> },
    ];

    return (
        <div style={{ maxWidth: '960px', margin: '40px auto', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
            
            {/* Seção de Título/Capa */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', background: '#f5f5f5', padding: '20px', borderRadius: '8px' }}>
                <div style={{ width: '100px', height: '100px', borderRadius: '50%', overflow: 'hidden', marginRight: '20px', border: '3px solid #007bff' }}>
                    <div style={{ width: '100%', height: '100%', backgroundColor: '#ccc', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        
                    </div>
                </div>
                <div>
                    <h2>{professional.name}</h2>
                    <p style={{ color: '#555', fontWeight: 'bold' }}>{professional.title}</p>
                    <Button onClick={handleContactClick} style={{ marginTop: '10px' }}>
                        Contatar Profissional
                    </Button>
                </div>
            </div>

            {/* Abas de Conteúdo */}
            <Tabs tabs={tabData} />

        </div>
    );
};

export default ProfessionalProfile;