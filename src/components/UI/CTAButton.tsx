type CTAButtonProps = {
  children: React.ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'ghost'
}

export const CTAButton = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
}: CTAButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`aw-cta aw-cta-${variant}`}
    >
      <span>{children}</span>
    </button>
  )
}

