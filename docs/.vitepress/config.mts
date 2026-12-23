import { defineConfig } from 'vitepress'
import UnoCSS from 'unocss/vite'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'

export default defineConfig({
  vite: {
    plugins: [
      UnoCSS({
        configFile: './uno.config.ts'
      }),
    ]
  },
  head: [
    ['link', { rel: 'icon', href: '/denpa-song/assets/misc/icon_new_alt.ico' }],
    ['meta', { name: 'google-site-verification', content: '3JRpQeAUujxZ0cO-7Tjqan1udYrgepMLMw5LQnnLXiU' }],
    ['meta', { property: 'og:title', content: 'Denpa Song Archive' }],
    ['meta', { property: 'og:description', content: 'Denpa Song Archive to please the heart of otaku!' }],
    ['meta', { property: 'og:url', content: 'https://denpa-song-archive.github.io/denpa-song/' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://denpa-song-archive.github.io/denpa-song/assets/banners/banner.png' }],
  ],
  sitemap: {
    hostname: 'https://denpa-song-archive.github.io/denpa-song/'
  },
  base: "/denpa-song/",
  cleanUrls: true,
  title: "denpa song",
  description: "resources",
  lastUpdated: false,
  markdown: {
    config(md) {
      md.use(tabsMarkdownPlugin)
    },
  },
  themeConfig: {
    logo: '/denpa-song/assets/misc/icon_new_alt.png',
    outline: {
      level: [1, 3],
      label: 'ｷﾀ━━(ﾟ∀ﾟ)━━!!!!.'
    },
    docFooter: {
      prev: false,
      next: false
    },
    /*
    search: {
      provider: 'local'
      options: {
        miniSearch: {
          searchOptions: {
            fuzzy: 0.2,
            prefix: true,
            boost: { title: 4, text: 2, headings: 1 }
          }
        },
        translations: {
          button: {
            buttonText: 'Search',
            buttonAriaLabel: 'Search'
          },
          modal: {
            noResultsText: 'No results found',
            resetButtonTitle: 'Reset search',
            footer: {
              selectText: 'to select',
              navigateText: 'to navigate',
              closeText: 'to close'
            }
          }
        }
      }
    },
    */
    sidebar: [
      {
        text: '<span class="i-lucide:badge-info"></span> About',
        collapsed: false,
        link: '/about/',
        items: [
          {
            text: '<span class="i-lucide:book-marked"></span> Glossary',
            collapsed: true,
            link: '/about/glossary'
          },
          /*
          {
            text: '<span class="i-lucide:book-search"></span> 🚧 Etymology',
            collapsed: false,
            link: '/about/etymology'
          },
          */
        ]
      },
      {
        text: '<span class="i-lucide:user"></span> Bodies (8)',
        collapsed: true,
        link: '/bodies/',
        items: [
          {
            text: '<span class="i-lucide:building-2"></span> Publishers',
            collapsed: true,
            link: '/bodies/publishers',
          },
          {
            text: '<span class="i-lucide:disc-3"></span> Labels',
            collapsed: true,
            link: '/bodies/labels',
          },
          {
            text: '<span class="i-lucide:briefcase-business"></span> Talent Agencies',
            collapsed: true,
            link: '/bodies/agencies',
          },
          {
            text: '<span class="i-lucide:house-heart"></span> Circles',
            collapsed: true,
            link: '/bodies/circles',
          },
          {
            text: '<span class="i-lucide:users"></span> Units',
            collapsed: true,
            link: '/bodies/units',
          },
          {
            text: '<span class="i-lucide:circle-question-mark"></span> Other',
            collapsed: true,
            link: '/bodies/other',
          },
          {
            text: '<span class="i-lucide:mic-vocal"></span> Vocalists',
            collapsed: true,
            link: '/bodies/vocalists',
          },
          {
            text: '<span class="i-lucide:keyboard-music"></span> Composers',
            collapsed: true,
            link: '/bodies/composers',
          },
          {
            text: '<span class="i-lucide:heart-handshake"></span> Collabs',
            collapsed: true,
            link: '/bodies/collabs',
          },
        ]
      },
      {
        text: '<span class="i-lucide:book-open"></span> References (8)',
        collapsed: true,
        link: '/reference/',
        items: [
          {
            text: '<span class="i-lucide:file-search-corner"></span> Hive',
            link: '/reference/hive'
          },
          {
            text: '<span class="i-lucide:book-headphones"></span> Database',
            link: '/reference/database'
          },
          {
            text: '<span class="i-lucide:book-marked"></span> Wiki',
            link: '/reference/wiki'
          },
          {
            text: '<span class="i-lucide:file-box"></span> Projects',
            link: '/reference/projects'
          },
          {
            text: '<span class="i-lucide:file-spreadsheet"></span> Boards',
            collapsed: true,
            link: '/reference/boards'
          },
          {
            text: '<span class="i-lucide:file-user"></span> Blogposts',
            collapsed: true,
            link: '/reference/blogposts'
          },
          {
            text: '<span class="i-lucide:file-heart"></span> Fanpages',
            link: '/reference/fanpages'
          },
          {
            text: '<span class="i-lucide:messages-square"></span> Interviews',
            link: '/reference/interviews'
          },
        ]
      },
      {
        text: '<span class="i-lucide:headphones"></span> Media',
        collapsed: false,
        link: '/media/',
        items: [
          {
            text: '<span class="i-lucide:download"></span> Downloads',
            link: '/media/downloads'
          },
          {
            text: '<span class="i-lucide:monitor-play"></span> Streaming',
            link: '/media/streaming'
          },
        ]
      },
      {
        text: '<span class="i-lucide:beer"></span> Misc',
        collapsed: false,
        link: '/misc/',
        items: [
          {
            text: '<span class="i-lucide:sparkles"></span> Aesthetic',
            collapsed: true,
            link: '/misc/aesthetic'
          },
          /*
          {
            text: '<span class="i-lucide:star"></span> 🚧 Iconic Denpa Songs',
            collapsed: true,
            link: '/misc/top',
          },
          */
          {
            text: '<span class="i-lucide:sprout"></span> Pre 2000s Denpa Song',
            collapsed: true,
            link: '/misc/pre',
          },
          /*
          {
            text: '<span class="i-lucide:gamepad-2"></span> 🚧 Video Games',
            collapsed: true,
            link: '/misc/games',
          },
          {
            text: '<span class="i-lucide:rabbit"></span> 🚧 Sticker Packs',
            collapsed: true,
            link: '/misc/packs',
          },
          {
            text: '<span class="i-lucide:bar-chart-big"></span> 🚧 Iceberg Chart',
            collapsed: true,
            link: '/misc/iceberg',
          },
          */
          {
            text: '<span class="i-lucide:image"></span> Banner Gallery',
            collapsed: true,
            link: '/misc/banner',
          },
          {
            text: '<span class="i-lucide:venetian-mask"></span> VTuber',
            collapsed: true,
            link: '/misc/vtuber',
          },
          {
            text: '<span class="i-lucide:house-heart"></span> Communities',
            collapsed: true,
            link: '/misc/communities',
          },
          {
            text: '<span class="i-lucide:chart-spline"></span> 🚧 Timeline',
            collapsed: false,
            link: '/misc/timeline'
          },
          {
            text: '<span class="i-lucide:graduation-cap"></span> Culture Reading',
            collapsed: true,
            link: '/misc/culture',
          },
        ]
      },
    ],
  }
})