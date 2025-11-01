// /src/screens/Home/Home.jsx (Refatorado)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { POPULAR_CATEGORIES } from '../../constants/services';
import Input from '../../components/common/Input/Input';
import Button from '../../components/common/Button/Button';

// Componente para o Card de Categoria
const CategoryCard = ({ icon, name, onClick }) => (
  <div
    onClick={onClick}
    style={{
      textAlign: 'center',
      padding: '20px',
      border: '1px solid #eee',
      borderRadius: '8px',
      margin: '10px',
      width: '200px',
      cursor: 'pointer',
      backgroundColor: 'white'
    }}
  >
    <div style={{ fontSize: '32px', marginBottom: '10px' }}>{icon}</div>
    <strong>{name}</strong>
  </div>
);

const Home = () => {
  const [service, setService] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  // Função refatorada para a busca principal
  const handleSearch = () => {
    // 1. Cria o objeto de parâmetros de consulta
    const queryParams = new URLSearchParams();

    // 2. Adiciona o serviço e a localização se não estiverem vazios
    if (service.trim()) {
      queryParams.append('service', service.trim());
    }
    if (location.trim()) {
      queryParams.append('location', location.trim());
    }

    // 3. Verifica se pelo menos um termo foi preenchido
    if (queryParams.toString()) {
      // Navega para a tela de resultados com os parâmetros
      navigate(`${ROUTES.SEARCH_RESULTS}?${queryParams.toString()}`);
    } else {
      alert('Por favor, preencha o que você precisa!');
    }
  };
   
  // Função para navegação de categorias
  const handleCategoryClick = (slug) => {
      // Navega usando o parâmetro 'category'
      navigate(`${ROUTES.SEARCH_RESULTS}?category=${slug}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {/* 1. Banner Principal (Busca) */}
      <div
        style={{
          background: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(./servicepro-bg.jpg)', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '100%',
          color: 'white',
          padding: '80px 0',
          textAlign: 'center'
        }}
      >
        <h2>Encontre o profissional ideal real para o seu projeto</h2>
        <p>Serviços de qualidade, avaliados e perto de você</p>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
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
      <div style={{ marginTop: '40px', maxWidth: '960px', width: '100%' }}>
        <h3>Categorias Populares</h3>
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
          backgroundColor: '#f0f8ff',
          border: '1px solid #dcdcdc',
          padding: '20px',
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '40px',
          marginBottom: '40px',
          maxWidth: '960px',
          width: '100%'
        }}
      >
        <div>
          <p style={{ fontWeight: 'bold', color: '#007bff' }}>É Prestador de Serviço?</p>
          <p>Cadastre-se e conquiste novos clientes!</p>
        </div>
        <Button onClick={() => navigate(ROUTES.FOR_PROFESSIONALS)}>
          Começar Agora
        </Button>
      </div>

    </div>
  );
};

export default Home;