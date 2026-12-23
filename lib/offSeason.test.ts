import {describe, expect, it} from 'vitest'

import {isGuideVisible, requireVisibleGuide} from '@/lib/offSeason'
import type {SiteSettings} from '@/lib/types'

const base: SiteSettings = {disclaimer: null, sampleBallotUrl: null}

describe('isGuideVisible', () => {
  it('stays on when the switch is missing, blank, or on', () => {
    expect(isGuideVisible(null)).toBe(true)
    expect(isGuideVisible(base)).toBe(true)
    expect(isGuideVisible({...base, guideVisible: null})).toBe(true)
    expect(isGuideVisible({...base, guideVisible: true})).toBe(true)
  })

  it('turns off only for an explicit false', () => {
    expect(isGuideVisible({...base, guideVisible: false})).toBe(false)
  })
})

describe('requireVisibleGuide', () => {
  it('does nothing while the guide is on', () => {
    expect(() => requireVisibleGuide(base)).not.toThrow()
  })

  it('sends a temporary redirect to the homepage while the guide is off', () => {
    let digest = ''
    try {
      requireVisibleGuide({...base, guideVisible: false})
    } catch (error) {
      digest = (error as {digest?: string}).digest ?? ''
    }
    expect(digest).toBe('NEXT_REDIRECT;replace;/;307;')
  })
})
