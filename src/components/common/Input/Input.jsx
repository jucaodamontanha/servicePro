const Input = ({ placeholder, ...props }) => (
  <input
    style={{ padding: '10px', margin: '5px', borderRadius: '5px', border: '1px solid #ccc', flexGrow: 1 }}
    placeholder={placeholder}
    {...props}
  />
);
export default Input;