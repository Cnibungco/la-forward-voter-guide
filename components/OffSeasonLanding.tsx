import Image from 'next/image'

import {Announcement} from '@/components/Announcement'
import {CommunityLinks} from '@/components/CommunityLinks'
import {Cta} from '@/components/Cta'
import {
  DONATE_BUTTON_LABEL,
  DONATE_HREF,
  MAILING_LIST_HREF,
  MAILING_LIST_LABEL,
  OFF_SEASON_ABOUT_BODY,
  OFF_SEASON_ABOUT_HEAD,
  OFF_SEASON_BODY,
  OFF_SEASON_DONATE_ASK,
  OFF_SEASON_HEAD,
  OFF_SEASON_IMAGE,
  OFF_SEASON_RESOURCES,
  OFF_SEASON_RESOURCES_HEAD,
} from '@/lib/copy'
import type {ResolvedAnnouncement} from '@/lib/siteSettings'

import landing from './Landing.module.css'
import styles from './OffSeasonLanding.module.css'

/**
 * The homepage while "Show the voter guide" is off in Site Settings.
 * Nothing here names an election or a date, so it does not go stale
 * between cycles. Voting rules stay on the official sites it links to.
 */
export function OffSeasonLanding({announcement}: {announcement: ResolvedAnnouncement | null}) {
  return (
    <main className={landing.wrap}>
      <div className={landing.heroMedia}>
        <Image
          src={OFF_SEASON_IMAGE.src}
          alt={OFF_SEASON_IMAGE.alt}
          width={OFF_SEASON_IMAGE.width}
          height={OFF_SEASON_IMAGE.height}
          priority
          className={landing.heroImage}
          sizes="(max-width: 720px) 100vw, 720px"
        />
      </div>

      <section className={styles.intro} aria-labelledby="off-season-heading">
        <h2 id="off-season-heading" className={styles.head}>
          {OFF_SEASON_HEAD}
        </h2>
        <p className={styles.body}>{OFF_SEASON_BODY}</p>
        <Cta href={MAILING_LIST_HREF} external>
          {MAILING_LIST_LABEL}
        </Cta>
      </section>

      <Announcement announcement={announcement} />

      <section className={landing.addressCard} aria-labelledby="resources-heading">
        <h2 id="resources-heading" className={landing.addressLabel}>
          {OFF_SEASON_RESOURCES_HEAD}
        </h2>
        <ul className={styles.resources}>
          {OFF_SEASON_RESOURCES.map((resource) => (
            <li key={resource.href}>
              <a href={resource.href} target="_blank" rel="noopener noreferrer" className={landing.card}>
                <span className={landing.cardBody}>
                  {resource.label}
                  <span className={styles.note}>{resource.note}</span>
                </span>
                <span className={landing.cardChev} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.about} aria-labelledby="about-heading">
        <h2 id="about-heading" className={landing.addressLabel}>
          {OFF_SEASON_ABOUT_HEAD}
        </h2>
        {OFF_SEASON_ABOUT_BODY.map((paragraph) => (
          <p key={paragraph} className={styles.body}>
            {paragraph}
          </p>
        ))}
      </section>

      <div id="donate" className={landing.give}>
        <p className={landing.giveText}>{OFF_SEASON_DONATE_ASK}</p>
        <Cta href={DONATE_HREF} external variant="donate" size="compact">
          {DONATE_BUTTON_LABEL}
        </Cta>
      </div>

      <CommunityLinks />
    </main>
  )
}
