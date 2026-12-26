import { experiences, navigation, profile, projects } from '@/content/site-content.json'

export const withBasePath = (assetPath: string) =>
  `${import.meta.env.BASE_URL}${assetPath.replace(/^\/+/, '')}`

type NavItem = {
  label: string
  href: string
}

type SiteProfile = {
  name: string
  title: string
  summary: string
  primaryTechnologies: string[]
  blogIntro: string
  contactHeadline: string
  location: string
  email: string
  linkedin: string
  github: string
  siteUrl: string
  resumePdfUrl: string
  profileImageUrl: string
}

type Experience = {
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
  tech: string[]
}

type ProjectLink = {
  live?: string
  github?: string
  writeUp?: string
}

type Project = {
  title: string
  description: string
  tech: string[]
  links?: ProjectLink
  caseStudy: string[]
}

export const SITE_PROFILE: SiteProfile = {
  name: profile.name,
  title: profile.title,
  summary: profile.summary,
  primaryTechnologies: profile.primaryTechnologies,
  blogIntro: profile.blogIntro,
  contactHeadline: profile.contactHeadline,
  location: profile.location,
  email: profile.email,
  linkedin: profile.linkedin,
  github: profile.github,
  siteUrl: profile.siteUrl,
  resumePdfUrl: withBasePath(profile.resumePdf),
  profileImageUrl: withBasePath(profile.profileImage),
}

export const NAV_ITEMS: NavItem[] = navigation

// Keep consecutive roles at the same employer together, in career order.
export const EXPERIENCE_GROUPS = experiences.reduce<{ company: string; roles: Experience[] }[]>(
  (groups, experience) => {
    const previous = groups.at(-1)
    if (previous?.company === experience.company) {
      previous.roles.push(experience)
    } else {
      groups.push({ company: experience.company, roles: [experience] })
    }
    return groups
  },
  [],
)

export const PROJECTS: Project[] = projects
