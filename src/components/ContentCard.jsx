export default function ContentCard({
  title,
  titleSize = 'md',
  description,
  headerButton,
  footer,
  footerAlign = 'left',
  compact = false,
  className = '',
  children,
}) {
  return (
    <div className={`content-card ${className}`.trim()}>
      {(title || headerButton) && (
        <div className="content-card__header">
          <div className="content-card__header-content">
            {title && (
              <h5 className="content-card__title">{title}</h5>
            )}
            {headerButton && (
              <div className="content-card__header-button">{headerButton}</div>
            )}
          </div>
          {description && (
            <div className="content-card__description">{description}</div>
          )}
        </div>
      )}
      <div className={`content-card__body ${compact ? 'elv-px-5 elv-pb-6' : ''}`.trim()}>
        {children}
      </div>
      {footer && (
        <div className={`content-card__footer ${footerAlign === 'left' ? 'content-card__footer--left' : ''}`.trim()}>
          {footer}
        </div>
      )}
    </div>
  )
}
