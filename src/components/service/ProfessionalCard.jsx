// /src/components/service/ProfessionalCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import Button from '../common/Button/Button';

const ProfessionalCard = ({ professional }) => {
    const navigate = useNavigate();

    const handleViewProfile = () => {
        // Navega para o perfil usando o ID dinâmico
        navigate(ROUTES.PROFESSIONAL_PROFILE.replace(':id', professional.id));
    };
    
    // Simula a navegação para o contato direto
    const handleContact = () => {
        navigate(ROUTES.CONTACT_FORM.replace(':id', professional.id));
    };

    return (
        <div style={{ 
            display: 'flex', 
            border: '1px solid #ccc', 
            padding: '15px', 
            marginBottom: '15px', 
            borderRadius: '8px',
            backgroundColor: 'white',
            alignItems: 'center'
        }}>
            {/* Foto/Ícone */}
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#007bff', marginRight: '20px' }}>
                {/* 

[Image of Profile]
 */}
            </div>

            {/* Informações */}
            <div style={{ flexGrow: 1 }}>
                <h4 style={{ margin: '0 0 5px 0' }}>{professional.name} - {professional.title}</h4>
                <p style={{ margin: 0, color: '#555' }}>
                    {professional.location} | ⭐ {professional.rating} ({professional.reviewsCount})
                </p>
            </div>

            {/* Ações */}
            <div style={{ display: 'flex', gap: '10px' }}>
                <Button onClick={handleViewProfile} style={{ backgroundColor: '#007bff' }}>
                    Ver Perfil
                </Button>
                <Button primary onClick={handleContact}>
                    Contatar
                </Button>
            </div>
        </div>
    );
};

export default ProfessionalCard;