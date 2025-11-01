// /src/components/common/Input/Input.jsx (Estilos Atualizados)

const Input = ({ placeholder, ...props }) => (
  <input
    style={{ 
      padding: '12px 15px', // Um pouco mais de padding
      margin: '5px', 
      borderRadius: '5px', 
      border: '1px solid var(--color-border)', 
      flexGrow: 1,
      minWidth: '200px',
      fontSize: '16px'
    }}
    placeholder={placeholder}
    {...props}
  />
);
export default Input;