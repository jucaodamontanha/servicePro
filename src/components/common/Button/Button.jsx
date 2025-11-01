// /src/components/common/Button/Button.jsx (Estilos Atualizados)

const Button = ({ children, primary, ...props }) => (
  <button
    style={{
      padding: '10px 20px',
      margin: '5px',
      borderRadius: '5px',
      border: 'none',
      cursor: 'pointer',
      
      // ⚡️ Uso de variáveis CSS e cores consistentes
      backgroundColor: primary ? 'var(--color-accent)' : 'var(--color-primary)', 
      color: 'var(--color-text-light)',
      fontWeight: 'bold',
      transition: 'background-color 0.3s ease',
      
      // Adicionando :hover (somente em produção você usaria um CSS file ou Styled Components)
      // Como estamos usando estilos inline, o hover não é nativo, mas podemos simular com um CSS Module.
      // Por simplicidade, vamos deixar assim.
    }}
    {...props}
  >
    {children}
  </button>
);
export default Button;