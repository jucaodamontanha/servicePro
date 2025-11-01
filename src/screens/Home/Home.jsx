// /src/screens/Home/Home.jsx (Refatorado)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { POPULAR_CATEGORIES } from '../../constants/services';
import Input from '../../components/common/Input/Input';
import Button from '../../components/common/Button/Button';

const CategoryCard = ({ icon, name, onClick }) => (
  <div
    onClick={onClick}
    style={{
      textAlign: 'center',
      padding: '30px 20px', // Mais padding para ficar mais robusto
      border: '1px solid var(--color-border)',
      borderRadius: '8px',
      margin: '10px',
      width: 'calc(25% - 20px)', // Layout em 4 colunas com margem
      minWidth: '180px',
      cursor: 'pointer',
      backgroundColor: 'var(--color-text-light)', // Fundo branco (Light)
      boxShadow: '0 4px 10px rgba(0,0,0,0.08)', // Sombra para destaque
      transition: 'transform 0.2s, box-shadow 0.2s',
      // Adicionando :hover (Em produção, usaria CSS Module ou Styled Components)
      // No React puro, o hover é tratado via useState ou CSS externo
    }}
  >
    <div style={{ 
      fontSize: '36px', // Ícones maiores
      marginBottom: '10px', 
      color: 'var(--color-primary)' 
    }}>{icon}</div>
    <strong>{name}</strong>
  </div>
);

const Home = () => {
  const [service, setService] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  // Função refatorada para a busca principal
  const handleSearch = () => {
    const queryParams = new URLSearchParams();
    if (service.trim()) {
      queryParams.append('service', service.trim());
    }
    if (location.trim()) {
      queryParams.append('location', location.trim());
    }

    if (queryParams.toString()) {
      navigate(`${ROUTES.SEARCH_RESULTS}?${queryParams.toString()}`);
    } else {
      alert('Por favor, preencha o que você precisa!');
    }
  };
   
  // Função para navegação de categorias
  const handleCategoryClick = (slug) => {
      navigate(`${ROUTES.SEARCH_RESULTS}?category=${slug}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
      
      {/* 1. Banner Principal (Busca) - ESTILOS CONSOLIDADOS */}
      <div
        style={{
          // Fundo escuro com sobreposição azul forte (consistente com o modelo)
          background: `linear-gradient(rgba(0, 50, 150, 0.8), rgba(0, 50, 150, 0.8)), url(./servicepro-bg.jpg)`, 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '100%',
          color: 'var(--color-text-light)',
          padding: '100px 0', // Maior Padding
          textAlign: 'center'
        }}
      >
        <h2 style={{ fontSize: '2.5em', marginBottom: '10px', color: 'var(--color-text-light)' }}>
          Encontre o profissional ideal real para o seu projeto
        </h2>
        <p style={{ fontSize: '1.2em', marginBottom: '30px', color: '#cceeff' }}>
          Serviços de qualidade, avaliados e perto de você
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px', padding: '0 20px' }}>
          <Input
            placeholder="O que você precisa? (Ex: Eletiscita)"
            value={service}
            onChange={(e) => setService(e.target.value)}
            style={{ width: '350px' }}
          />
          <Input
            placeholder="Onde? (Ex: Cidade, CEP)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={{ width: '200px' }}
          />
          <Button primary onClick={handleSearch}>
            Buscar
          </Button>
        </div>
      </div>
      
      {/* 2. Categorias Populares */}
      <div style={{ marginTop: '40px', maxWidth: '960px', width: '100%', padding: '0 20px' }}>
        <h3 style={{ color: 'var(--color-text-dark)' }}>Categorias Populares</h3>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
          {POPULAR_CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              icon={cat.icon}
              name={cat.name}
              onClick={() => handleCategoryClick(cat.slug)}
            />
          ))}
        </div>
      </div>
      
      {/* 3. Chamada para Prestadores */}
      <div
        style={{
          backgroundColor: 'var(--color-text-light)', // Fundo Branco
          border: '1px solid var(--color-border)',
          padding: '20px',
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '40px',
          marginBottom: '40px',
          maxWidth: '960px',
          width: '100%',
          boxShadow: '0 4px 8px rgba(0,0,0,0.05)'
        }}
      >
        <div>
          <p style={{ fontWeight: 'bold', color: 'var(--color-primary)' }}>É Prestador de Serviço?</p>
          <p style={{ color: 'var(--color-text-dark)' }}>Cadastre-se e conquiste novos clientes!</p>
        </div>
        <Button onClick={() => navigate(ROUTES.FOR_PROFESSIONALS)} style={{ backgroundColor: 'var(--color-primary)' }}>
          Começar Agora
        </Button>
      </div>

    </div>
  );
};

export default Home;