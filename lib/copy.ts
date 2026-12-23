/**
 * Fallback strings for the public guide. Election-cycle copy — key dates,
 * the home announcement, about text, the donate line, and the campaign
 * donor line — is edited in Studio under Site Settings. These constants
 * are what the site shows when those fields are empty. The announcement
 * has no fallback: a blank field stays hidden. Visual/layout chrome stays
 * in CSS.
 */

/**
 * Used when Site Settings has no election name. Editors replace this
 * each cycle with a short label such as "November 2026".
 */
export const ELECTION_NAME_FALLBACK = 'November 2026'

export const SITE_NAME = 'LA Forward Voter Guide'

/** Homepage heading, and the text beside the logo on other pages. */
export function headerTagline(electionName: string): string {
  return `${electionName} Los Angeles Progressive Voter Guide`
}

export const SITE_URL = 'https://laforwardguide.org'

/**
 * Homepage document title. The date comes from Site Settings.
 * "General Election" is this cycle's wording; change it in code for a primary.
 */
export function siteTitle(electionName: string): string {
  return `Los Angeles Progressive Voter Guide - ${electionName} - Comprehensive General Election Ballot — LA Forward`
}

/** Homepage search snippet. The description that ranked on the old Squarespace page. */
export function siteDescription(): string {
  return "Welcome to LA Forward's comprehensive progressive voter guide with detailed recommendations of measures and candidates for council, legislature, and judge for Los Angeles County, California, and dozens of cities including LA, Santa Clarita, Burbank, Santa Monica, Culver City, West Hollywood, Alhambra, West Covina, Pasadena, Palmdale, and more."
}

/** Browser title for a city, district, or index page. Not the on-page heading. */
export function guidePageTitle(subject: string, electionName: string): string {
  return `${subject} Progressive Voter Guide - ${electionName} — LA Forward`
}

/** Meta description for an inner page. `subject` is that page's own name. */
export function guidePageDescription(subject: string, electionName: string): string {
  return `${subject} in the Los Angeles Progressive Voter Guide for the ${electionName} election by LA Forward.`
}

/** Search snippets longer than this get cut off in Google. */
export const SNIPPET_MAX = 155

function joinTopics(names: string[]): string {
  if (names.length <= 1) return names[0] ?? ''
  if (names.length === 2) return `${names[0]} and ${names[1]}`
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`
}

function topicClause(names: string[], more: boolean): string {
  const list = more
    ? names.length === 1
      ? `${names[0]} and more`
      : `${joinTopics(names)}, and more`
    : joinTopics(names)
  return ` Includes ${list}.`
}

/**
 * Inner-page snippet. Names offices and measures until the text would
 * pass `SNIPPET_MAX`, then closes with "and more."
 */
export function guideSnippet(subject: string, electionName: string, topics: string[]): string {
  const base = guidePageDescription(subject, electionName)
  const names = [...new Set(topics.map((topic) => topic.trim()).filter((topic) => topic.length > 0))]
  if (names.length === 0 || base.length >= SNIPPET_MAX) return base

  const included: string[] = []
  for (const name of names) {
    const withName = `${base}${topicClause([...included, name], false)}`
    if (withName.length > SNIPPET_MAX) break
    included.push(name)
  }

  if (included.length === 0) return base
  if (included.length === names.length) return `${base}${topicClause(included, false)}`

  const withMore = `${base}${topicClause(included, true)}`
  if (withMore.length <= SNIPPET_MAX) return withMore
  if (included.length === 1) return base
  return `${base}${topicClause(included.slice(0, -1), true)}`
}

export const VIEW_GUIDE_LABEL = 'View the Guide'

export const HERO_IMAGE_SRC = '/banner.jpg'

export const HERO_IMAGE_WIDTH = 1920

export const HERO_IMAGE_HEIGHT = 960

export const HERO_IMAGE_ALT =
  'Illustrated banner for the 2026 General Election LA Forward Voter Guide, showing neighbors carrying ballots'

export const LAVOTE_HREF = 'https://www.lavote.gov'

export const REGISTER_HREF = 'https://registertovote.ca.gov/'

export const CHECK_REGISTRATION_HREF = 'https://voterstatus.sos.ca.gov'

export const REGISTER_LABEL = 'Register to vote'

export const CHECK_REGISTRATION_LABEL = 'Check registration'

export const KEY_DATES_HEAD = 'Key dates'

export type KeyDatePart = string | {href: string; label: string} | {strong: string}

export interface KeyDate {
  date: string
  event: KeyDatePart[]
  electionDay?: boolean
}

/** Fallback dates for the Nov 3, 2026 general. Live dates are edited in Studio. */
export const KEY_DATES: KeyDate[] = [
  {
    date: 'OCT 19',
    event: [
      'Last day to register online (or update your address) to receive your ballot by mail. After this, register and vote in person at a vote center.',
    ],
  },
  {
    date: 'OCT 24',
    event: ['Vote centers open across LA County.'],
  },
  {
    date: 'OCT 27',
    event: [
      {href: LAVOTE_HREF, label: 'Last recommended day'},
      ' to mail your ballot at the post office.',
    ],
  },
  {
    date: 'NOV 3',
    event: ["Election Day (but don't wait)."],
    electionDay: true,
  },
]

export const ORG_NAME = 'LA Forward'

export const ORG_HREF = 'https://www.laforward.org'

export const DONATE_HREF = 'https://secure.actblue.com/donate/lafvg'

export const MAILING_LIST_LABEL = 'Get on our mailing list'

export const MAILING_LIST_HREF = 'https://www.laforward.org/newsletter'

/** Query key the EveryAction form on MAILING_LIST_HREF reads to pre-fill its email field. */
export const MAILING_LIST_EMAIL_PARAM = 'em'

export const CONTACT_LABEL = 'Contact us'

export const CONTACT_HREF = 'https://www.laforward.org/contact'

export const INSTAGRAM_HREF = 'https://www.instagram.com/laforward'

export const BLUESKY_HREF = 'https://bsky.app/profile/laforward.org'

export const TIKTOK_HREF = 'https://www.tiktok.com/@laforward'

export const LINKEDIN_HREF =
  'https://www.linkedin.com/company/la-forward/posts/?feedView=all'

export const DONATE_POPUP_TITLE = 'Support LA Forward'

export const DONATE_POPUP_BODY =
  "If this voter guide has been useful for you, we'd be grateful for a donation so we can reach even more people."

export const DONATE_POPUP_DISMISS = 'Not now'

export const COURAGE_CA_HREF = 'https://couragecalifornia.org'

export const TRUST_STATEMENT =
  'Candidates and ballot measure committees were not given the opportunity to pay for preferential treatment and were not shown these recommendations before they were published.'

export const METHODOLOGY_SUMMARY = 'About this guide and how we research candidates'

export const METHODOLOGY_BODY =
  'Volunteers research every contested race and measure directly: public filings, voting records, community group positions, and direct outreach to campaigns. We rate every entry, including when we land on No Recommendation, and we publish our reasoning for all of it.'

export const LANDING_ABOUT_SUMMARY = 'About this guide and how we arrived at our recommendations'

export const TRANSLATE_NOTE = 'Translations are automatic and may not be perfect.'

export const LANDING_ABOUT_BODY = [
  'LA Forward is dedicated to democracy. We support policies and power-building to make Los Angeles County a fair, flourishing place for everyone.',
  "We've been publishing detailed voter guides every election since we launched in Fall 2016. Our local candidate endorsements are the result of a multi-step process. For all other candidates and measures, the recommendations here were written by a team of volunteers and staff. Our team consulted publicly available media coverage, candidate and organizational websites, and conducted interviews with people in our networks and on the ground to make our decisions and complete our write-ups.",
  "If this voter guide has been useful for you, we'd be grateful for a donation of any amount to help cover the costs of making it every election! More than 75% of our budget comes from small-dollar donations from people like you.",
  TRANSLATE_NOTE,
]

export const ADDRESS_LABEL = 'Find your ballot'

export const HOME_ADDRESS_LABEL = 'Home address'

export const ADDRESS_PLACEHOLDER = 'Start typing your address'

export const ADDRESS_PICK_HINT = 'Start typing, then tap your address in the list.'

export const ADDRESS_NEED_STREET =
  'We need a street address with a house number to find your ballot. A zip code or a street name covers more than one set of races. Type the full street address, then tap it in the list.'

export const ADDRESS_NOT_FOUND =
  "We couldn't find that house number. Check it, then tap the address in the list."

export const ADDRESS_LOOKUP_UNAVAILABLE =
  "Address lookup isn't available right now. You can still browse the guide by city."

export const PRIVACY_NOTE =
  "We match this to your district, then don't store it, not in a database, not in analytics, not in a log."

export const FIND_YOUR_CITY_LABEL = 'Find your city'

export const GUIDE_SEARCH_LABEL = 'Search the guide'

export const GUIDE_SEARCH_EMPTY = 'Nothing matches that search.'

export const STATEWIDE_EYEBROW = 'Statewide'

export const COUNTYWIDE_EYEBROW = 'Countywide'

export const LOCAL_EYEBROW = 'Citywide'

/** Distinct from LOCAL_EYEBROW so the LA card and the city list aren't both "Citywide". */
export const FIND_YOUR_CITY_EYEBROW = 'LA County Cities'

export const CITIES_TITLE = 'Find your city'

export const CITIES_BODY = 'Search or scroll to your city, then tap it to see that ballot.'

export const CITIES_EMPTY = 'No cities match that search.'

export const NAV_STATE_COUNTY = 'State & county'

export const NAV_STATE_EMPTY = 'No state or county matches that search.'

export const BROWSE_MANUALLY = 'or browse manually'

export const JUMP_TO_LABEL = 'Jump to'

export const RACES_LABEL = 'Races'

export const MEASURES_LABEL = 'Ballot measures'

export const REGION_EMPTY = 'Nothing entered for this region yet.'

export const DISTRICT_EMPTY = 'Nothing entered for this district yet.'

export const ENTRY_NO_REASONING = 'No reasoning published yet.'

export const LANDING_LOOKUP_ERROR =
  'Something went wrong looking up that address. Browse a jurisdiction below. Nothing about it was stored.'

export const CITIES_NONE = 'No city guides have been published yet.'

export const TAP_HINT = 'Tap a name to read why.'

export const TAP_HINT_MEASURE = 'Tap a Ballot Measure to read why.'

export const TAP_HINT_BALLOT = 'Tap a race/measure to read why.'

export const BALLOT_EMPTY = 'No races or measures match your address in this guide.'

export const SHOW_EVERYTHING_LABEL = 'Show everything'

export const SHOW_ONLY_MY_BALLOT_LABEL = 'Show only my ballot'

export const BALLOT_FILTERING_COPY = 'Showing the races and measures that apply to this address.'

export const BALLOT_FULL_COPY = 'Showing every race and measure in the guide.'

export const OPEN_CITY_LIST_LABEL = 'Search the guide'

export const CLOSE_CITY_LIST_LABEL = 'Close search'

export const DONATE_BUTTON_LABEL = 'Donate'

export const EMPTY_GUIDE_COPY = 'Nothing has been published yet. Please check back soon.'

export const NOT_FOUND_TITLE = "We can't find that page."

export const NOT_FOUND_BODY = 'It may have moved. Head home or find your city.'

export const NOT_FOUND_HOME = 'Back to home'

export const LOAD_ERROR_TITLE = "We couldn't load the guide."

export const LOAD_ERROR_BODY =
  'The connection dropped while loading recommendations. Try again in a moment.'

export const TRY_AGAIN_LABEL = 'Try again'

export const NO_REC_LEGEND_NOTE =
  'Gray labels are real ratings, not missing write-ups. “Write-up coming soon” means we have not published yet.'

export function ballotCityImprecision(cityTitle: string): string {
  return `We matched ${cityTitle}, but not every local district yet, so this city's full local list is included.`
}

export const BALLOT_ADDRESS_PREFIX = 'For'

export const CHANGE_ADDRESS_LABEL = 'Change address'

export const CANCEL_CHANGE_ADDRESS_LABEL = 'Cancel'

export const BALLOT_CHANGE_ERROR =
  'Something went wrong looking up that address. Your current ballot is unchanged. Nothing about it was stored.'

export const BALLOT_LOOKUP_STATUS = 'Looking up your ballot…'

export const DONATE_ASK =
  "If this voter guide has been useful for you, we'd be grateful for a donation so we can reach even more people."

export const SHARE_HEAD = 'Share this Voter Guide'

/** Header control on narrow screens. The dialog title stays SHARE_HEAD. */
export const SHARE_HEADER_SHORT = 'Share'

export const SHARE_CLOSE_LABEL = 'Close'

export const SHARE_BODY = 'Download the graphic, or share it with a short line already filled in.'

export const SHARE_TEXT = 'I just used this Voter Guide!'

export const SHARE_TITLE = 'LA Forward Voter Guide'

export const SHARE_BUTTON_LABEL = 'Share'

export const SHARE_COPY_LABEL = 'Copy link'

export const SHARE_COPIED_LABEL = 'Link copied'

export const SHARE_COPY_MANUAL = 'Select and copy this link.'

export const SHARE_DOWNLOAD_LABEL = 'Download graphic'

/** Shared folder of ready-to-post social media graphics. */
export const SHARE_GRAPHICS_HREF =
  'https://drive.google.com/drive/folders/1ODbfvAOPIelfrYrTWdugV7hm8Q8485DN?usp=sharing'

export const SHARE_GRAPHICS_LABEL = 'Social media graphics'

/**
 * Designed share graphic (2:1 banner). Keep the download filename extension
 * in sync with this file. Width and height match the file's pixel size so
 * the share dialog doesn't reserve the wrong box.
 */
export const SHARE_GRAPHIC_SRC = '/banner.jpg'

export const SHARE_GRAPHIC_WIDTH = 1920

export const SHARE_GRAPHIC_HEIGHT = 960

export const SHARE_GRAPHIC_DOWNLOAD = 'la-forward-voter-guide.jpg'

/**
 * Legally required campaign footer, rendered once from the root layout.
 * Wording must match counsel's copy. Donor name and amount are the fields
 * most likely to change. The address link is a Google Maps search until a
 * confirmed maps URL replaces it. The `#` in the street address is
 * percent-encoded so it stays in the query string.
 */
export const CAMPAIGN_DISCLAIMER = {
  paidForPrefix: 'Paid for by LA Forward Action Fund, ',
  address: '2012 Business Center Dr #130 Irvine, CA 92612',
  addressHref:
    'https://www.google.com/maps/search/?api=1&query=2012%20Business%20Center%20Dr%20%23130%20Irvine%2C%20CA%2092612',
  majorFundingBy: 'Major Funding by:',
  donor: 'Elizabeth Thomas in the amount of $5,000',
  notAuthorized: 'Not Authorized by any candidate or a committee controlled by a candidate.',
  fundingDetailsPrefix: 'Funding details at ',
  ethicsLabel: 'ethics.lacity.gov',
  ethicsHref: 'https://ethics.lacity.gov',
} as const

export const LEGEND_HEAD = 'Our ratings, in full'

export const LEGEND_SUB =
  'Every race and measure gets one of these. We write out our reasoning for all of them, including when we don\'t have a strong opinion.'

export const LEGEND_TRIGGER = 'What do the ratings mean?'

export const MEASURE_LEGEND_HEAD = 'For ballot measures'

export const OUTSIDE_EYEBROW = 'Outside LA County'

export const OUTSIDE_TITLE = "That address isn't in our coverage area, but you're not stuck."

export const OUTSIDE_BODY =
  "We only cover LA County races and measures right now, so we couldn't match that address to a ballot. Nothing about it was stored. Statewide, county, and Los Angeles guides are still available."

export const DEFAULT_DISCLAIMER =
  'These are races and measures where LA Forward has made recommendations.'

export const SAMPLE_BALLOT_LABEL = 'Official LA County sample ballot'

export const COMING_SOON_LABEL = 'Write-up coming soon'

/**
 * Off-season homepage: what the site shows while "Show the voter guide" is
 * off in Site Settings. Keep election names and dates out of these, so the
 * page stays accurate between cycles. For news, use the announcement field.
 */
export const OFF_SEASON_TAGLINE = 'Los Angeles Progressive Voter Guide'

export const OFF_SEASON_SEO_TITLE = 'Los Angeles Progressive Voter Guide — LA Forward'

export const OFF_SEASON_SEO_DESCRIPTION =
  "LA Forward's progressive voter guide for Los Angeles County returns next election. Register to vote, check your registration, and find official ballot information."

/** The banner cropped below its lettering, which names the 2026 election. */
export const OFF_SEASON_IMAGE = {
  src: '/banner-off-season.jpg',
  width: 1920,
  height: 748,
  alt: 'Illustration of neighbors walking together and carrying ballots',
} as const

export const OFF_SEASON_HEAD = "We're between elections"

export const OFF_SEASON_BODY =
  "Our last voter guide has wrapped up, and we'll be back with a new one."

export const SUBSCRIBE_HEAD = 'Subscribe to our mailing list to find out when we release our next voter guide'

export const SUBSCRIBE_EMAIL_LABEL = 'Email address'

export const SUBSCRIBE_BUTTON_LABEL = 'Subscribe'

export const SUBSCRIBE_NOTE = "You'll add your name and ZIP code on laforward.org to finish signing up."

export const OFF_SEASON_RESOURCES_HEAD = 'Get ready to vote'

export const OFF_SEASON_RESOURCES = [
  {
    href: REGISTER_HREF,
    label: REGISTER_LABEL,
    note: 'Register or update your address with the California Secretary of State.',
  },
  {
    href: CHECK_REGISTRATION_HREF,
    label: CHECK_REGISTRATION_LABEL,
    note: 'Confirm that your registration is active and your details are right.',
  },
  {
    href: LAVOTE_HREF,
    label: 'Find your ballot and upcoming elections',
    note: 'Official information from the LA County Registrar-Recorder/County Clerk.',
  },
] as const

export const OFF_SEASON_ABOUT_HEAD = 'About LA Forward'

export const OFF_SEASON_ABOUT_BODY = [
  'LA Forward is dedicated to democracy. We support policies and power-building to make Los Angeles County a fair, flourishing place for everyone.',
  "We've been publishing detailed voter guides since we launched in Fall 2016, researched and written by a team of volunteers and staff.",
  TRANSLATE_NOTE,
]

export const OFF_SEASON_DONATE_ASK =
  'More than 75% of our budget comes from small-dollar donations. Help us make the next voter guide.'

export const OFF_SEASON_NOT_FOUND_BODY = 'It may have moved. Head home for voting resources.'
