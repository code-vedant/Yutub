const Button = ({ 
    children, 
    type = 'button', 
    disabled = false, 
    isLoading = false, 
    loadingText = 'Loading...', 
    className = '',
    onClick,
    ...props 
  }) => {
    return (
      <button
        type={type}
        disabled={disabled || isLoading}
        className={`${className} app-btn${isLoading ? " app-btn-loading" : ""}`}
        onClick={onClick}
        aria-busy={isLoading}
        {...props}
      >
        {isLoading && <span className="app-btn-spinner" aria-hidden="true" />}
        {isLoading ? loadingText : children}
      </button>
    );
  };
  
  export default Button;