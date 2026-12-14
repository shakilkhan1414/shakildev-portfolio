export type Img = { src: string; w: number; h: number; alt: string }
export type Link = { label: string; href: string }
export type Social = { label: string; href: string; icon: 'linkedin' | 'github' | 'facebook' | 'fiverr' | 'mail' }

export type Profile = {
  name: string
  shortName: string
  role: string
  roles: string[]
  location: string
  email: string
  phone: string
  availability: string
  tagline: string
  summary: string[]
  socials: Social[]
  cvUrl: string
}

export type Stat = { value: number; suffix: string; label: string }

export type CaseStudy = {
  slug: string
  title: string
  client: string
  period?: string
  role: string
  summary: string
  built: string[]
  impact: string[]
  stack: string[]
  image: Img
  device: 'browser' | 'phone'
  links: Link[]
  accent: 'cyan' | 'violet' | 'pink' | 'green'
}

export type Repo = {
  name: string
  title: string
  description: string
  stack: string[]
  banner: Img
  repoUrl: string
  liveUrl?: string
}

export type Job = { company: string; title: string; period: string; location: string; bullets: string[] }
export type Edu = { degree: string; school: string; period: string; detail?: string }
export type Cert = { title: string; issuer: string; year: string }
export type SkillGroup = { group: string; items: string[] }

/** `url` is an external site, or an in-page anchor (`#case-…`) for applications without a public site. */
export type ClientSite = { id: string; name: string; url: string; image: Img; tags: string[]; kind?: 'app' | 'site' }
