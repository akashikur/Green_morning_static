import { LOGO_PATH, SITE_NAME } from '../config'

export default function Logo({ className = '', size = 'header', animated = false }) {
  return (
    <a
      href="#"
      className={`logo logo--${size} ${animated ? 'logo--animated' : ''} ${className}`.trim()}
    >
      <span className="logo__ring">
        {animated && <span className="logo__orbit" aria-hidden="true" />}
        <span className="logo__glow" aria-hidden="true" />
        <img src={LOGO_PATH} alt={SITE_NAME} className="logo__image" />
      </span>
    </a>
  )
}
