import Arrow from "./Arrow";

/**
 * Understated text call-to-action: uppercase label, animated underline,
 * arrow that eases forward on hover.
 *
 * @param {object} props
 * @param {string} props.href
 * @param {boolean} [props.light] — light variant for dark backgrounds
 */
export default function ArrowLink({ href, light = false, className = "", children, ...rest }) {
  return (
    <a
      href={href}
      className={`link-arrow ${light ? "link-arrow--light" : ""} ${className}`.trim()}
      {...rest}
    >
      <span className="link-arrow__text">{children}</span>
      <Arrow />
    </a>
  );
}
