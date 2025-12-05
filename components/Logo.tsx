interface LogoProps {
  className?: string
  size?: number
}

export default function Logo({ className = '', size = 32 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Elemento morado (violeta digital) - forma angular/geométrica tipo S estilizado */}
      {/* Parte inferior del morado (se dibuja primero para que quede debajo) */}
      <path
        d="M20 65 L30 75 L50 65 L50 55 L35 45 L20 45 Z"
        fill="#6C5CE7"
        stroke="#2D3436"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      
      {/* Elemento verde salvia - parte que pasa sobre el morado en el medio */}
      <path
        d="M50 45 Q60 40 70 45 Q75 50 70 55"
        fill="#5E8C61"
        stroke="#2D3436"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Parte superior del morado */}
      <path
        d="M20 25 L35 15 L50 25 L50 35 L35 45 L50 45 L50 35 L20 35 Z"
        fill="#6C5CE7"
        stroke="#2D3436"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="miter"
      />
      
      {/* Elemento verde salvia - forma curvilínea/orgánica tipo Q estilizado */}
      {/* Parte superior del Q */}
      <path
        d="M55 20 Q70 15 80 25 Q85 40 80 50 Q75 55 70 55"
        fill="#5E8C61"
        stroke="#2D3436"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Parte inferior del Q - curva orgánica que pasa bajo el morado */}
      <path
        d="M70 55 Q65 70 55 75 Q45 75 40 65 Q35 50 45 40 Q55 30 65 30 Q70 30 75 35 Q80 40 80 50"
        fill="#5E8C61"
        stroke="#2D3436"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Cola del Q que se entrelaza y termina en punta */}
      <path
        d="M50 70 Q55 80 50 85 Q48 88 45 85"
        fill="#5E8C61"
        stroke="#2D3436"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

