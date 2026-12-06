import { pictureUrl } from './pictureUrl.ts'
import styles from './Picture.module.css'

/**
 * A picture from the picture set, by name. Decorative (`alt=""`): the label
 * beside it is the accessible name and what is read aloud. An unknown name
 * shows an empty frame (the validator reports it).
 */
export function Picture({ name, className }: { name: string; className?: string }) {
  const url = pictureUrl(name)
  const cls = className ? `${styles.picture} ${className}` : styles.picture
  if (!url) return <span className={`${cls} ${styles.missing}`} data-picture={name} aria-hidden />
  return <img className={cls} src={url} alt="" draggable={false} data-picture={name} />
}
