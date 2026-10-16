import { useInView } from "../hooks/useInView";

/**
 * Full-bleed image that settles from a gentle scale as it scrolls into view,
 * with a restrained zoom on hover.
 *
 * @param {object} props
 * @param {string} props.src — image source
 * @param {string} props.alt — descriptive alternative text
 * @param {string} [props.ratio="4 / 5"] — aspect ratio of the frame
 * @param {number} [props.delay=0] — reveal delay in ms
 * @param {string} [props.loading="lazy"] — loading strategy
 */
export default function RevealImage({
  src,
  alt,
  ratio = "4 / 5",
  delay = 0,
  loading = "lazy",
  className = "",
  ...rest
}) {
  const { ref, inView } = useInView({ threshold: 0.15 });
  return (
    <div
      ref={ref}
      className={`media ${inView ? "is-visible" : ""} ${className}`.trim()}
      style={{ aspectRatio: ratio, transitionDelay: delay ? `${delay}ms` : undefined }}
    >
      <img src={src} alt={alt} loading={loading} decoding="async" {...rest} />
    </div>
  );
}
