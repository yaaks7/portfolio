/**
 * A small mark that something runs.
 * @use Next to a word, for an action of a few seconds.
 * @avoid A whole page: use Skeleton. A button: use its `loading`. More than ten seconds: use Progress.
 * @example
 * <Loader size={20} />
 */
export function Loader({ size = 16 }: { size?: number }) {
  return <span className="ds-loader" aria-hidden="true" style={{ width: size, height: size }}><i /><i /><i /></span>
}
