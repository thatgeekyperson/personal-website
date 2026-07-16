import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// index.html is string-patched by scripts/lighthouse-playbook.js in CI, so these
// assertions guard the social-preview tags against accidental regressions.
const html = readFileSync(resolve(__dirname, '../../index.html'), 'utf8')

const CANONICAL_URL = 'https://manankhasgiwale.xyz/'
const OG_IMAGE_URL = 'https://manankhasgiwale.xyz/og-image.png'
const DESCRIPTION =
  'Manan Khasgiwale — software engineer specialising in data pipelines. Projects, background, and contact.'

function metaContent(attr: 'property' | 'name', key: string): string | null {
  const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="([^"]*)"`, 'i')
  return html.match(re)?.[1] ?? null
}

describe('OpenGraph tags in index.html', () => {
  it('has og:title matching the document title', () => {
    expect(metaContent('property', 'og:title')).toBe('Manan — Developer')
    expect(html).toContain('<title>Manan — Developer</title>')
  })

  it('has og:description matching the meta description', () => {
    expect(metaContent('property', 'og:description')).toBe(DESCRIPTION)
    expect(metaContent('name', 'description')).toBe(DESCRIPTION)
  })

  it('has og:type website and the canonical og:url', () => {
    expect(metaContent('property', 'og:type')).toBe('website')
    expect(metaContent('property', 'og:url')).toBe(CANONICAL_URL)
  })

  it('has an absolute og:image with dimensions and alt text', () => {
    expect(metaContent('property', 'og:image')).toBe(OG_IMAGE_URL)
    expect(metaContent('property', 'og:image:width')).toBe('1200')
    expect(metaContent('property', 'og:image:height')).toBe('630')
    expect(metaContent('property', 'og:image:alt')).toBeTruthy()
  })
})

describe('Twitter card tags in index.html', () => {
  it('uses summary_large_image with matching title and description', () => {
    expect(metaContent('name', 'twitter:card')).toBe('summary_large_image')
    expect(metaContent('name', 'twitter:title')).toBe('Manan — Developer')
    expect(metaContent('name', 'twitter:description')).toBe(DESCRIPTION)
  })

  it('has an absolute twitter:image', () => {
    expect(metaContent('name', 'twitter:image')).toBe(OG_IMAGE_URL)
  })
})
