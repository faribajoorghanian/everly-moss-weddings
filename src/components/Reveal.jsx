import { useInView } from "../hooks/useInView";

/**
 * Fades and lifts its children into view once they enter the viewport.
 *
 * @param {object} props
 * @param {keyof JSX.IntrinsicElements} [props.as="div"] — element to render
 * @param {number} [props.delay=0] — transition delay in ms (for staggering)
 * @param {number} [props.y=26] — vertical offset in px
 */
export default function Reveal({
  as: Tag = "div",
  delay = 0,
  y = 26,
  className = "",
  style,
  ...rest
}) {
  const { ref, inView } = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined, "--reveal-y": `${y}px`, ...style }}
      {...rest}
    />
  );
}
