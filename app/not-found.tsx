import Link from 'next/link'

import {CITIES_TITLE, NOT_FOUND_BODY, NOT_FOUND_HOME, NOT_FOUND_TITLE, OFF_SEASON_NOT_FOUND_BODY} from '@/lib/copy'
import {getGuide} from '@/lib/guide'
import {isGuideVisible} from '@/lib/offSeason'

import styles from './not-found.module.css'

export default async function NotFound() {
  const {settings} = await getGuide()
  const visible = isGuideVisible(settings)

  return (
    <main className={styles.wrap}>
      <h1 className={styles.title}>{NOT_FOUND_TITLE}</h1>
      <p className={styles.body}>{visible ? NOT_FOUND_BODY : OFF_SEASON_NOT_FOUND_BODY}</p>
      <p className={styles.links}>
        <Link href="/">{NOT_FOUND_HOME}</Link>
        {visible && <Link href="/cities">{CITIES_TITLE}</Link>}
      </p>
    </main>
  )
}
