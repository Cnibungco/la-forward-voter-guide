import {redirect} from 'next/navigation'

import type {SiteSettings} from '@/lib/types'

/**
 * The "Show the voter guide" switch in Studio's Site Settings.
 *
 * Only an explicit `false` hides the guide. A missing field, or missing
 * settings, leaves it on, so a bad payload can never take the guide down
 * in the middle of an election.
 */
export function isGuideVisible(settings: SiteSettings | null | undefined): boolean {
  return settings?.guideVisible !== false
}

/**
 * Sends a guide page to the homepage while the guide is off. Call it first
 * in every page that shows guide content.
 *
 * `redirect` is a temporary 307 on purpose. A permanent redirect is cached
 * by browsers, so returning voters would still land on the homepage after
 * the guide is switched back on for the next election.
 */
export function requireVisibleGuide(settings: SiteSettings | null | undefined): void {
  if (!isGuideVisible(settings)) redirect('/')
}
