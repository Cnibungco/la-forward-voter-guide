import type {ResolvedAnnouncement} from '@/lib/siteSettings'

import styles from './Landing.module.css'

/** The Site Settings announcement. Renders nothing when it is blank. */
export function Announcement({announcement}: {announcement: ResolvedAnnouncement | null}) {
  if (!announcement) return null
  return (
    <aside className={styles.announcement} aria-label="Announcement">
      <p>
        {announcement.text}
        {announcement.label && announcement.href ? (
          <>
            {' '}
            <a href={announcement.href} target="_blank" rel="noopener noreferrer">
              {announcement.label}
            </a>
          </>
        ) : null}
      </p>
    </aside>
  )
}
