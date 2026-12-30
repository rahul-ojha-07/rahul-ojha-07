import { readFile, writeFile } from 'node:fs/promises'
import { createSSRApp } from 'vue'
import { renderToString, type SSRContext } from 'vue/server-renderer'
import App from './App.vue'
import type { Portfolio } from './services/dataService'

const template = await readFile('dist/index.html', 'utf8')
const data: Portfolio = JSON.parse(await readFile('dist/data.json', 'utf8'))
const { profile, sectionVisibility: visible } = data
const url = 'https://rahulojha.in/'

// Only serialize the sections the app needs for the initial render.
const snapshot: Portfolio = {
  profile,
  sectionVisibility: visible,
  about: visible?.about === false ? undefined : data.about,
  skills: visible?.about === false ? undefined : data.skills,
  experiences: visible?.experience === false ? undefined : data.experiences,
  projects: visible?.projects === false ? undefined : data.projects,
  articles: visible?.articles === false ? undefined : data.articles,
  education: visible?.education === false ? undefined : data.education,
  faqs: visible?.faq === false ? undefined : data.faqs,
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': url + '#profile',
  url,
  name: `${profile.name} | ${profile.title}`,
  inLanguage: 'en',
  isPartOf: { '@type': 'WebSite', '@id': url + '#website', name: profile.name, url },
  mainEntity: {
    '@type': 'Person',
    '@id': url + '#person',
    name: profile.name,
    url,
    image: url + 'images/profile.jpeg',
    jobTitle: profile.title,
    description: visible?.home === false ? undefined : profile.bio,
    sameAs: profile.socialLinks?.map(link => link.url),
    worksFor: { '@type': 'Organization', name: profile.company },
    homeLocation: { '@type': 'Place', name: profile.location },
    alumniOf: snapshot.education?.map(school => ({
      '@type': 'EducationalOrganization', name: school.school,
    })),
    knowsAbout: snapshot.skills?.categories?.flatMap(category => category.items),
  },
}

// A literal closing script tag in portfolio text must stay inside the JSON.
function inlineJson(value: unknown) {
  return JSON.stringify(value).replaceAll('<', '\\u003c')
}

const context: SSRContext = {}
const html = await renderToString(createSSRApp(App, { initialData: snapshot }), context)
const page = template
  .replace('<!--structured-data-->', () => `<script type="application/ld+json">${inlineJson(schema)}</script>`)
  .replace('<div id="app"></div>', () => `<div id="app">${html}</div>`)
  .replace('<div id="modals"></div>', () => `<div id="modals">${context.teleports?.['#modals'] ?? ''}</div>
    <script id="portfolio-data" type="application/json">${inlineJson(snapshot)}</script>`)

await writeFile('dist/index.html', page)
