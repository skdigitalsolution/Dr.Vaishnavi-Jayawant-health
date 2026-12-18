export const bonusResources = [
  {
    id: 'circle-of-life',
    title: 'Circle of Life',
    lines: [
      'Find balance in everyday life.',
      'Build meaningful habits.',
    ],
    pages: 77,
    image: `${import.meta.env.BASE_URL}images/ebook/circle-of-life-cover.webp`,
  },
  {
    id: 'health',
    title: '5 Pillars of Good Health',
    lines: [
      'Learn simple wellness habits.',
      'Build a healthier daily routine.',
    ],
    pages: 19,
    image: `${import.meta.env.BASE_URL}images/ebook/health-cover.webp`,
  },
  {
    id: 'wealth',
    title: 'The Side Hustle Funnel',
    lines: [
      'Turn knowledge into opportunities.',
      'Explore a structured side business.',
    ],
    pages: 43,
    image: `${import.meta.env.BASE_URL}images/ebook/wealth-cover.webp`,
  },
]

export const bonusPageCount = bonusResources.reduce((sum, book) => sum + book.pages, 0)

export const bonusBookCount = bonusResources.length
export const complimentaryEBooks = bonusBookCount + ' complimentary eBooks'
export const eBookRegistrationNote = 'Included with every successful paid registration.'
