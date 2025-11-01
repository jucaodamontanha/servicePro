import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ROUTES } from './constants/routes';
import SearchResults from './screens/SearchResults/SearchResults';

// Importa as telas
import Home from './screens/Home/Home';
import ProfessionalProfile from './screens/ProfessionalProfile/ProfessionalProfile';
import Contact from './screens/Contact/Contact';

// Exemplo de Layout (que conteria Navbar e Footer)
const Layout = ({ children }) => (
  <>
    <nav style={{ background: '#007bff', padding: '10px', color: 'white' }}>ServicePro </nav>
    <main style={{ padding: '20px' }}>{children}</main>
    <footer style={{ background: '#333', color: 'white', padding: '10px', marginTop: '20px' }}>ServicePro </footer>
  </>
);


function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Rota da Página Inicial */}
          <Route path={ROUTES.HOME} element={<Home />} />

          {/* Rota do Perfil do Profissional (o :id será usado para buscar os dados) */}
          <Route path={ROUTES.PROFESSIONAL_PROFILE} element={<ProfessionalProfile />} />

          {/* Rota do Formulário de Contato/Orçamento */}
          <Route path={ROUTES.CONTACT_FORM} element={<Contact />} />
          {/* Rota da Página de Resultados de Busca */}
          <Route path={ROUTES.SEARCH_RESULTS} element={<SearchResults />} />

          {/* Exemplo de rota 404 */}
          <Route path="*" element={<h1>404 - Página Não Encontrada</h1>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;