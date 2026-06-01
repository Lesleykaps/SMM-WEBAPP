interface FloralSvgProps {
  className?: string;
  variant?: "petal" | "star" | "leaf";
}

export function FloralSvg({ className = "", variant = "petal" }: FloralSvgProps) {
  return (
    <svg
      className={`absolute pointer-events-none opacity-[0.12] ${className}`}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {variant === "petal" && (
        <>
          <path
            d="M100 20C80 50 20 80 20 100C20 120 80 150 100 180C120 150 180 120 180 100C180 80 120 50 100 20Z"
            stroke="white"
            strokeWidth="0.5"
          />
          <path
            d="M40 100C40 80 80 40 100 40C120 40 160 80 160 100C160 120 120 160 100 160C80 160 40 120 40 100Z"
            stroke="white"
            strokeWidth="0.5"
          />
        </>
      )}
      {variant === "star" && (
        <>
          <path
            d="M100 20C110 60 150 100 180 100C150 100 110 140 100 180C90 140 50 100 20 100C50 100 90 60 100 20Z"
            stroke="white"
            strokeWidth="0.5"
          />
          <circle cx="100" cy="100" r="30" stroke="white" strokeWidth="0.5" />
        </>
      )}
      {variant === "leaf" && (
        <>
          <path
            d="M100 0C100 0 150 50 150 100C150 150 100 200 100 200C100 200 50 150 50 100C50 50 100 0 100 0Z"
            stroke="white"
            strokeWidth="0.5"
          />
          <path
            d="M0 100C0 100 50 50 100 50C150 50 200 100 200 100C200 100 150 150 100 150C50 150 0 100 0 100Z"
            stroke="white"
            strokeWidth="0.5"
          />
        </>
      )}
    </svg>
  );
}
