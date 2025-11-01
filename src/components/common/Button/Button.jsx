const Button = ({ children, primary, ...props }) => (
  <button
    style={{
      padding: '10px 20px',
      margin: '5px',
      borderRadius: '5px',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: primary ? '#ff6600' : '#007bff', // Cor Laranja para Buscar
      color: 'white',
      fontWeight: 'bold'
    }}
    {...props}
  >
    {children}
  </button>
);
export default Button;