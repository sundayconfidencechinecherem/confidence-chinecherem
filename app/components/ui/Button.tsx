interface Props {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export default function Button({ 
  children, 
  href, 
  onClick, 
  variant = 'primary',
  className = '' 
}: Props) {
  const baseStyles = 'px-6 py-3 font-mono text-sm rounded border transition-all duration-300 inline-block';
  
  // Your orange #ff6d00 for buttons in BOTH themes
  const variants = {
    primary: 'border-[#ff6d00] text-[#ff6d00] bg-transparent hover:bg-[rgba(255,109,0,0.08)] hover:shadow-[0_0_15px_rgba(255,109,0,0.2)]',
    secondary: 'border-slate text-slate hover:border-[#ff6d00] hover:text-[#ff6d00] hover:bg-[rgba(255,109,0,0.08)]',
  };

  if (href) {
    return (
      <a 
        href={href} 
        className={`${baseStyles} ${variants[variant]} ${className}`}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}