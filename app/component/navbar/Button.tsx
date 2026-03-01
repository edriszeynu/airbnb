"use client"

interface ButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
  outline?: boolean
  small?: boolean
  Icon?: React.ElementType
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  disabled,
  outline,
  small,
  Icon,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        flex items-center justify-center gap-2
        rounded-md font-medium transition-colors
        ${small ? "px-2 py-1 text-xs" : "px-4 py-2 text-sm"}
        ${
          outline
            ? "bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-100"
            : "bg-blue-500 text-white hover:bg-blue-600"
        }
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
    >
      {Icon && <Icon size={16} />}
      {label}
    </button>
  )
}

export default Button