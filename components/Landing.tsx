'use client'

import Image from 'next/image'
import Link from 'next/link'
import {useRouter} from 'next/navigation'
import {Fragment, useState} from 'react'

import {AddressLookup, type AddressNotice} from '@/components/AddressLookup'
import {Announcement} from '@/components/Announcement'
import {CommunityLinks} from '@/components/CommunityLinks'
import {Cta} from '@/components/Cta'
import {useMatch} from '@/components/MatchProvider'
import {PortableText} from '@/components/PortableText'
import {RatingLegend} from '@/components/RatingLegend'
import {TrustCallout} from '@/components/TrustCallout'
import {
  ADDRESS_LABEL,
  BALLOT_LOOKUP_STATUS,
  BROWSE_MANUALLY,
  CHECK_REGISTRATION_HREF,
  CHECK_REGISTRATION_LABEL,
  COUNTYWIDE_EYEBROW,
  COURAGE_CA_HREF,
  DONATE_BUTTON_LABEL,
  DONATE_HREF,
  FIND_YOUR_CITY_EYEBROW,
  FIND_YOUR_CITY_LABEL,
  HERO_IMAGE_ALT,
  HERO_IMAGE_HEIGHT,
  HERO_IMAGE_SRC,
  HERO_IMAGE_WIDTH,
  KEY_DATES_HEAD,
  LANDING_LOOKUP_ERROR,
  LEGEND_HEAD,
  LEGEND_SUB,
  LOCAL_EYEBROW,
  REGISTER_HREF,
  REGISTER_LABEL,
  SAMPLE_BALLOT_LABEL,
  STATEWIDE_EYEBROW,
  VIEW_GUIDE_LABEL,
} from '@/lib/copy'
import type {HomeLinks} from '@/lib/shellPayload'
import type {ResolvedHomeCopy} from '@/lib/siteSettings'

import styles from './Landing.module.css'

interface LandingProps {
  links: HomeLinks
  sampleBallotUrl: string | null
  disclaimer: string
  home: ResolvedHomeCopy
}

export function Landing({links, sampleBallotUrl, disclaimer, home}: LandingProps) {
  const router = useRouter()
  const {lookupAddress, status} = useMatch()
  const [heroFailed, setHeroFailed] = useState(false)
  const [notice, setNotice] = useState<AddressNotice>(null)
  const [lookupError, setLookupError] = useState(false)

  const {state: stateRegion, county: countyRegion, laCity, hasCities, guideHref} = links

  async function handleAddressSelected(address: string) {
    setNotice(null)
    setLookupError(false)
    const destination = await lookupAddress(address)
    if (destination === 'ballot') router.push('/ballot')
    else if (destination === 'outside') router.push('/outside')
    else if (destination === 'incomplete' || destination === 'unmatched') setNotice(destination)
    else if (destination === 'error') setLookupError(true)
  }

  return (
    <main className={styles.wrap}>
      <section aria-label="Voter guide">
        <div className={styles.heroMedia}>
          {!heroFailed && (
            <Image
              src={HERO_IMAGE_SRC}
              alt={HERO_IMAGE_ALT}
              width={HERO_IMAGE_WIDTH}
              height={HERO_IMAGE_HEIGHT}
              priority
              className={styles.heroImage}
              sizes="(max-width: 720px) 100vw, 720px"
              onError={() => setHeroFailed(true)}
            />
          )}
          <div className={styles.heroPlate}>
            <Cta href={guideHref} className={styles.heroCta}>
              {VIEW_GUIDE_LABEL}
              <span className={styles.heroCtaArrow} aria-hidden="true">
                →
              </span>
            </Cta>
          </div>
        </div>
      </section>

      <Announcement announcement={home.announcement} />

      <div className={styles.addressCard}>
        <p className={styles.addressLabel}>{ADDRESS_LABEL}</p>
        <AddressLookup
          invalid={lookupError}
          notice={notice}
          onEdit={() => {
            setNotice(null)
            setLookupError(false)
          }}
          onSelect={handleAddressSelected}
        />
        {status === 'loading' && <p className={styles.status}>{BALLOT_LOOKUP_STATUS}</p>}
        {lookupError && (
          <p className={styles.statusError} role="alert">
            {LANDING_LOOKUP_ERROR}
            {sampleBallotUrl && (
              <>
                {' '}
                You can also check the{' '}
                <a href={sampleBallotUrl} target="_blank" rel="noopener noreferrer">
                  {SAMPLE_BALLOT_LABEL}
                </a>
                .
              </>
            )}
          </p>
        )}

        <div className={styles.orRow}>
          <span className={styles.orLine} />
          <span className={styles.orText}>{BROWSE_MANUALLY}</span>
          <span className={styles.orLine} />
        </div>

        <div className={styles.cards}>
        {stateRegion?.slug && (
          <Link href={`/guide/${stateRegion.slug}`} className={styles.card}>
            <span className={styles.cardBody}>
              <span className={styles.cardEyebrow}>{STATEWIDE_EYEBROW}</span>
              {stateRegion.title}
            </span>
            <span className={styles.cardChev} aria-hidden="true" />
          </Link>
        )}
        {countyRegion?.slug && (
          <Link href={`/guide/${countyRegion.slug}`} className={styles.card}>
            <span className={styles.cardBody}>
              <span className={styles.cardEyebrow}>{COUNTYWIDE_EYEBROW}</span>
              {countyRegion.title}
            </span>
            <span className={styles.cardChev} aria-hidden="true" />
          </Link>
        )}
        {laCity?.slug && (
          <Link href={`/guide/${laCity.slug}`} className={styles.card}>
            <span className={styles.cardBody}>
              <span className={styles.cardEyebrow}>{LOCAL_EYEBROW}</span>
              {laCity.title}
            </span>
            <span className={styles.cardChev} aria-hidden="true" />
          </Link>
        )}
        {hasCities && (
          <Link href="/cities" className={styles.card}>
            <span className={styles.cardBody}>
              <span className={styles.cardEyebrow}>{FIND_YOUR_CITY_EYEBROW}</span>
              {FIND_YOUR_CITY_LABEL}
            </span>
            <span className={styles.cardChev} aria-hidden="true" />
          </Link>
        )}
        </div>

        <p className={styles.courage}>
          Looking for a different county? Check out{' '}
          <a href={COURAGE_CA_HREF} target="_blank" rel="noopener noreferrer">
            Courage CA&apos;s statewide voter guide
          </a>
          .
        </p>
      </div>

      <div className={styles.legend} id="ratings">
        <p className={styles.legendHead}>{LEGEND_HEAD}</p>
        <p className={styles.legendSub}>{LEGEND_SUB}</p>
        <RatingLegend />
      </div>

      <section className={styles.datesCard} aria-labelledby="key-dates-heading">
        <div className={styles.datesAccent} aria-hidden="true">
          <span />
          <span />
        </div>
        <h2 id="key-dates-heading" className={styles.datesHead}>
          {KEY_DATES_HEAD}
        </h2>
        <ol className={styles.dates}>
          {home.keyDates.map((item) => (
            <li
              key={item.key}
              className={item.electionDay ? `${styles.dateRow} ${styles.electionDay}` : styles.dateRow}
            >
              <span className={styles.dateWhen}>{item.date}</span>
              <span className={styles.dateEvent}>
                <PortableText value={item.event} inline />
              </span>
            </li>
          ))}
        </ol>
        <div className={styles.dateActions}>
          <Cta href={CHECK_REGISTRATION_HREF} external className={styles.dateBtn}>
            {CHECK_REGISTRATION_LABEL}
          </Cta>
          <Cta href={REGISTER_HREF} external className={styles.dateBtn}>
            {REGISTER_LABEL}
          </Cta>
        </div>
      </section>

      <details className={styles.noteCard}>
        <summary className={styles.noteToggle}>
          <span>{home.aboutSummary}</span>
          <span className={styles.noteChev} aria-hidden="true" />
        </summary>
        <div className={styles.noteBody}>
          <p>{disclaimer}</p>
          {home.aboutParagraphs.map((paragraph, index) => (
            <Fragment key={`${index}-${paragraph.slice(0, 32)}`}>
              <p>{paragraph}</p>
              {index === home.trustAfter ? <TrustCallout statement={home.trustStatement} /> : null}
            </Fragment>
          ))}
          {home.aboutParagraphs.length === 0 ? <TrustCallout statement={home.trustStatement} /> : null}
          {sampleBallotUrl && (
            <p>
              <a href={sampleBallotUrl} target="_blank" rel="noopener noreferrer">
                {SAMPLE_BALLOT_LABEL} ↗
              </a>
            </p>
          )}
        </div>
      </details>

      <div id="donate" className={styles.give}>
        <p className={styles.giveText}>{home.donateAsk}</p>
        <Cta href={DONATE_HREF} external variant="donate" size="compact">
          {DONATE_BUTTON_LABEL}
        </Cta>
      </div>

      <CommunityLinks />
    </main>
  )
}
