// All biographical facts, statistics and achievements live here so they can be
// audited in one place. Each item that is approximate or disputed is marked with
// `note`, and the sources used are listed in SOURCES.md at the project root.

export type TimelineEntry = {
  years: string
  club: string
  country: string
  role: string
  summary: string
  highlight?: string
}

export const timeline: TimelineEntry[] = [
  {
    years: '2011–2012',
    club: 'FC Metz',
    country: 'France',
    role: 'Youth-to-senior breakthrough',
    summary:
      'Made his senior debut for Metz in January 2012 after rising through the club’s system, then left for Austria in the same year.',
  },
  {
    years: '2012–2014',
    club: 'Red Bull Salzburg',
    country: 'Austria',
    role: 'Star of the Austrian league',
    summary:
      'Scored prolifically in Austria and helped Salzburg win the Austrian Bundesliga, announcing himself to European scouts.',
    highlight: 'Austrian Bundesliga champion',
  },
  {
    years: '2014–2016',
    club: 'Southampton',
    country: 'England',
    role: 'Premier League arrival',
    summary:
      'Moved to the Premier League and quickly became one of the most dangerous attacking players in the division, earning a reputation for pace and directness.',
  },
  {
    years: '2016–2022',
    club: 'Liverpool',
    country: 'England',
    role: 'The prime years',
    summary:
      'Signed for Liverpool in 2016 and formed one of the most feared forward lines in world football alongside Mohamed Salah and Roberto Firmino, winning the club’s major honours of the era.',
    highlight: 'UEFA Champions League & Premier League',
  },
  {
    years: '2022–2025',
    club: 'Bayern Munich',
    country: 'Germany',
    role: 'Bundesliga chapter',
    summary:
      'Joined Bayern Munich in 2022, adding Bundesliga experience and continuing to score in the German top flight.',
    highlight: 'Bundesliga champion',
  },
  {
    years: '2025–',
    club: 'Al-Nassr',
    country: 'Saudi Arabia',
    role: 'Saudi Pro League',
    summary:
      'Moved to the Saudi Pro League with Al-Nassr, continuing a career that has now spanned four countries.',
    highlight: 'Saudi Pro League',
  },
]

export type Stat = {
  label: string
  value: string
  note?: string
}

export const careerStats: Stat[] = [
  { label: 'Born', value: '10 April 1992', note: 'Bambali, Sédhiou Region, Senegal' },
  { label: 'Position', value: 'Forward / Winger' },
  { label: 'Liverpool appearances', value: '269', note: 'Club total per lfchistory.net' },
  { label: 'Liverpool goals', value: '120', note: 'Club total per lfchistory.net' },
  { label: 'Senegal goals', value: '43', note: 'In 107 appearances, per Wikipedia' },
  { label: 'Ballon d’Or', value: '2nd (2022)', note: 'Finished 4th in 2019' },
]

export type Trophy = {
  title: string
  year: string
  detail: string
}

// Only honours that are confirmed by the sources listed in SOURCES.md.
export const trophies: Trophy[] = [
  {
    title: 'Africa Cup of Nations',
    year: '2021 (held 2022)',
    detail:
      'Senegal’s first AFCON title. Mané scored the winning penalty in the shoot-out final against Egypt and was named player of the tournament.',
  },
  {
    title: 'Africa Cup of Nations',
    year: '2025 (held 2026)',
    detail:
      'Senegal won the tournament again. Mané was named the best player of the competition, becoming the third African player to win that award twice.',
  },
  {
    title: 'Socrates Award',
    year: '2022',
    detail:
      'France Football’s humanitarian prize, awarded for his charitable work in his native Senegal.',
  },
  {
    title: 'Ballon d’Or',
    year: '2019 & 2022',
    detail: 'Finished 4th in 2019 and 2nd in 2022, behind Karim Benzema.',
  },
  {
    title: 'Austrian Bundesliga',
    year: '2014',
    detail: 'Champion with Red Bull Salzburg.',
  },
  {
    title: 'UEFA Champions League',
    year: '2019',
    detail: 'Winner with Liverpool, beating Tottenham Hotspur 2–0 in Madrid.',
  },
  {
    title: 'Premier League',
    year: '2019–20',
    detail:
      'Liverpool’s first top-flight league title in 30 years, won with Mané in the squad.',
  },
  {
    title: 'Bundesliga',
    year: 'With Bayern Munich',
    detail: 'Won the German league title during his time at Bayern Munich.',
  },
]

export type Highlight = {
  title: string
  // YouTube search-list playlist: resolves live to real highlight videos,
  // so no video IDs are hard-coded (and none can go stale).
  query: string
  tag: string
}

export const highlights: Highlight[] = [
  {
    title: 'Sadio Mané — Best Goals & Skills',
    query: 'Sadio Mané best goals and skills highlights',
    tag: 'Compilation',
  },
  {
    title: 'Liverpool — Mané in the Champions League',
    query: 'Sadio Mané Liverpool Champions League goals',
    tag: 'Liverpool',
  },
  {
    title: 'Senegal — AFCON Penalty Shoot-Out',
    query: 'Sadio Mané Senegal AFCON 2021 penalty final Egypt',
    tag: 'Senegal',
  },
]

export const timelineEvents = [
  {
    year: '1992',
    text: 'Born on 10 April in Bambali, Sédhiou Region, Senegal.',
  },
  {
    year: '2009',
    text: 'Scouts spot him playing in M’Bour, leading to a place at the Génération Foot academy.',
  },
  {
    year: '2012',
    text: 'Senior debut for FC Metz, followed by a move to Red Bull Salzburg.',
  },
  {
    year: '2014',
    text: 'Austrian champion with Salzburg; signs for Southampton.',
  },
  {
    year: '2016',
    text: 'Joins Liverpool and begins the prime years on Merseyside.',
  },
  {
    year: '2019',
    text: 'Wins the UEFA Champions League with Liverpool in Madrid.',
  },
  {
    year: '2022',
    text: 'Senegal lift the Africa Cup of Nations; Mané joins Bayern Munich.',
  },
  {
    year: '2026',
    text: 'Senegal win AFCON again; Mané is named the tournament’s best player.',
  },
]

export const humanitarian = [
  {
    title: 'Hospital in Bambali',
    year: '2021',
    text: 'Funded a hospital in his birthplace with maternity, dental and consultation facilities, then handed it to the Senegalese government.',
    note: 'Reported cost varies by outlet (roughly £450,000 to €530,000).',
  },
  {
    title: 'Secondary school',
    year: '2019',
    text: 'Funded a public secondary school in Bambali, and later supplied laptops and cash awards to students at the local high school.',
    note: 'Reported cost roughly £250,000.',
  },
  {
    title: 'Support for his home village',
    year: 'Ongoing',
    text: 'Continues to invest in community projects in Bambali and across the Sédhiou region, driven by his commitment to the place that shaped him.',
  },
]

export const playingStyle = [
  {
    title: 'Explosive pace',
    text: 'Known for acceleration over the first ten yards, allowing him to beat defenders in behind and on the break.',
  },
  {
    title: 'Direct dribbling',
    text: 'Takes players on with an intent to go to the byline or the inside channel rather than to keep the ball.',
  },
  {
    title: 'Relentless movement',
    text: 'Presses from the front, tracks back and runs channels, making him as valuable without the ball as with it.',
  },
  {
    title: 'Composure in front of goal',
    text: 'Clinical when given a chance, and remarkably reliable in big moments, including penalty shoot-outs at AFCON.',
  },
]
