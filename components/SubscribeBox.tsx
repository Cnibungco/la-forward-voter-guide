import {
  MAILING_LIST_EMAIL_PARAM,
  MAILING_LIST_HREF,
  SUBSCRIBE_BUTTON_LABEL,
  SUBSCRIBE_EMAIL_LABEL,
  SUBSCRIBE_HEAD,
  SUBSCRIBE_NOTE,
} from '@/lib/copy'

import cta from './Cta.module.css'
import landing from './Landing.module.css'
import styles from './SubscribeBox.module.css'

/**
 * Hands the visitor's email to the signup form on laforward.org, which also
 * requires a name and ZIP code. A plain GET form: this site never receives
 * or stores the address.
 */
export function SubscribeBox() {
  return (
    <section className={landing.addressCard} aria-labelledby="subscribe-heading">
      <h2 id="subscribe-heading" className={styles.head}>
        {SUBSCRIBE_HEAD}
      </h2>
      <form action={MAILING_LIST_HREF} method="get" target="_blank" rel="noopener noreferrer">
        <label htmlFor="subscribe-email" className={styles.label}>
          {SUBSCRIBE_EMAIL_LABEL}
        </label>
        <div className={styles.row}>
          <input
            id="subscribe-email"
            name={MAILING_LIST_EMAIL_PARAM}
            type="email"
            autoComplete="email"
            required
            maxLength={100}
            aria-describedby="subscribe-note"
            className={styles.input}
          />
          <button type="submit" className={`${cta.cta} ${cta.gold} ${cta.regular}`}>
            {SUBSCRIBE_BUTTON_LABEL}
          </button>
        </div>
        <p id="subscribe-note" className={styles.note}>
          {SUBSCRIBE_NOTE}
        </p>
      </form>
    </section>
  )
}
