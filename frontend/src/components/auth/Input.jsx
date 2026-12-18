const Input = ({ 
  type = 'text', 
  placeholder, 
  className = '', 
  register,
  name, 
  validation = {}, 
  error,
  ...props 
}) => {
  return (
     <>
      <input
        type={type}
        placeholder={placeholder}
        className={`${className}${error ? " app-input-error" : ""}`}
        aria-invalid={!!error}
        {...(register ? register(name, validation) : {})}
        {...props}
      />
      {error && <p className="ErrorMessage" role="alert">{error}</p>}
     </>
  );
};

export default Input;