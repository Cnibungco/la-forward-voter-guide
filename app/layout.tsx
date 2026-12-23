import {GoogleAnalytics} from '@next/third-parties/google'
import type {Metadata} from 'next'
import {Atkinson_Hyperlegible_Next, Barlow_Condensed} from 'next/font/google'

import {CampaignDisclaimer} from '@/components/CampaignDisclaimer'
import {DonatePrompt} from '@/components/DonatePrompt'
import {JsonLd} from '@/components/JsonLd'
import {MatchProvider} from '@/components/MatchProvider'
import {SiteHeader} from '@/components/SiteHeader'
import {
  HERO_IMAGE_ALT,
  HERO_IMAGE_HEIGHT,
  HERO_IMAGE_SRC,
  HERO_IMAGE_WIDTH,
  OFF_SEASON_IMAGE,
  OFF_SEASON_SEO_DESCRIPTION,
  OFF_SEASON_SEO_TITLE,
  OFF_SEASON_TAGLINE,
  SITE_NAME,
  SITE_URL,
  headerTagline,
} from '@/lib/copy'
import {getGuide} from '@/lib/guide'
import {isGuideVisible} from '@/lib/offSeason'
import {siteStructuredData} from '@/lib/seo'
import {resolvedElectionName, resolvedSeoDescription, resolvedSeoTitle} from '@/lib/siteSettings'

import './globals.css'

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()

const headingFont = Barlow_Condensed({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['600', '700', '800'],
})

const bodyFont = Atkinson_Hyperlegible_Next({
  subsets: ['latin'],
  variable: '--font-body',
})

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const {settings} = await getGuide()
  const visible = isGuideVisible(settings)
  const title = visible ? resolvedSeoTitle(settings) : OFF_SEASON_SEO_TITLE
  const description = visible ? resolvedSeoDescription(settings) : OFF_SEASON_SEO_DESCRIPTION
  const image = visible
    ? {src: HERO_IMAGE_SRC, width: HERO_IMAGE_WIDTH, height: HERO_IMAGE_HEIGHT, alt: HERO_IMAGE_ALT}
    : OFF_SEASON_IMAGE
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s · ${SITE_NAME}`,
    },
    description,
    applicationName: SITE_NAME,
    openGraph: {
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
      images: [
        {
          url: image.src,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      images: [image.src],
    },
  }
}

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const {settings} = await getGuide()
  const visible = isGuideVisible(settings)
  const tagline = visible ? headerTagline(resolvedElectionName(settings)) : OFF_SEASON_TAGLINE
  const description = visible ? resolvedSeoDescription(settings) : OFF_SEASON_SEO_DESCRIPTION

  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <JsonLd data={siteStructuredData(description)} />
        <MatchProvider>
          <SiteHeader tagline={tagline} showShare={visible} />
          {children}
          {visible && <DonatePrompt />}
        </MatchProvider>
        <footer>
          <CampaignDisclaimer />
        </footer>
      </body>
      {gaId && process.env.NODE_ENV === 'production' && (
        <GoogleAnalytics gaId={gaId} />
      )}
    </html>
  )
}
