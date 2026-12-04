// The day's news, as reported on Friday 4 December 2026.
// Leads carry a drawn scene; the region blocks carry the rest, three each;
// the "also today" strip carries the short items and the tape the numbers.

export const DAY = {
  weekday: 'Friday',
  date: '4 December 2026',
  short: '4 Dec 2026',
  strap: "Kyiv's deadliest night this winter · a mine claim shuts Hormuz cover · US payrolls slow to 41,000",
  sources:
    'Compiled from Reuters, AP, AFP, BBC, Al Jazeera, DW, Nikkei, The Hindu, Folha, Daily Trust, Bloomberg and exchange data, 4 December 2026.',
};

export const STATS = [
  { n: '31', unit: 'killed', label: 'in the Kyiv strikes' },
  { n: '480', unit: 'drones', label: 'fired overnight' },
  { n: '$94.20', unit: 'Brent', label: 'up 4.8% on Hormuz' },
  { n: '41,000', unit: 'jobs', label: 'US payrolls, November' },
  { n: '4.6%', unit: 'jobless', label: 'US unemployment' },
  { n: '1.1m', unit: 'moved', label: 'ahead of Cyclone Niva' },
];

export const LEADS = [
  {
    region: 'Europe',
    beat: 'conflict',
    scene: 'strike',
    kicker: 'KYIV · 04:12 LOCAL',
    head: "Kyiv's deadliest night this winter: 31 killed as drones and missiles hit four districts",
    dek: 'Rescuers pulled 19 people from a collapsed block in Darnytskyi. The EU called an emergency summit on air defence for Monday.',
    source: 'Reuters · AFP',
  },
  {
    region: 'Middle East',
    beat: 'energy',
    scene: 'tanker',
    kicker: 'STRAIT OF HORMUZ',
    head: 'Iran says a mine struck a product tanker; war-risk cover for the strait is withdrawn',
    dek: "All 21 crew were rescued from the Greek-owned Alkiviadis. Brent rose 4.8% to $94.20 and Washington ordered four minesweepers east.",
    source: 'Al Jazeera · Bloomberg',
  },
  {
    region: 'Americas',
    beat: 'economy',
    scene: 'jobs',
    kicker: 'WASHINGTON · 08:30 ET',
    head: 'US payrolls slow to 41,000 as unemployment reaches 4.6%, the highest since 2021',
    dek: 'Health care and construction added; federal payrolls fell a fourth month. Traders now price a March cut as the odds-on case.',
    source: 'AP · Bloomberg',
  },
];

// Three items per region block. beat drives the glyph colour.
export const REGIONS = [
  {
    name: 'Europe',
    note: 'war, budgets, weather',
    items: [
      { beat: 'politics', head: 'EU agrees a €50bn air-defence facility for Ukraine, first tranche in January', src: 'DW' },
      { beat: 'politics', head: 'Bundestag backs a 2027 budget that puts defence at 3.5% of GDP', src: 'Reuters' },
      { beat: 'disaster', head: 'Storm Brigid closes Dutch and Danish ports; two dead in Jutland', src: 'AFP' },
      { beat: 'labour', head: 'Italy strikes over the budget: trains, schools and ports stop for the day', src: 'ANSA' },
    ],
  },
  {
    name: 'Middle East',
    note: 'the strait, the talks',
    items: [
      { beat: 'politics', head: 'Iran and Oman open indirect talks in Muscat on tanker inspections', src: 'Reuters' },
      { beat: 'conflict', head: 'Ceasefire monitors log 14 violations on the Israel-Lebanon line', src: 'AP' },
      { beat: 'economy', head: 'Egypt clears an $8bn IMF review; the pound slides 6% in a day', src: 'Bloomberg' },
      { beat: 'energy', head: 'Aramco cuts its January price for Asian crude by 60 cents', src: 'Reuters' },
    ],
  },
  {
    name: 'Asia-Pacific',
    note: 'Tokyo, Delhi, Seoul',
    items: [
      { beat: 'politics', head: "Japan's Diet passes a record ¥12.3tn defence budget", src: 'Nikkei' },
      { beat: 'disaster', head: 'Cyclone Niva lands in Odisha; 1.1m evacuated, 9 dead', src: 'The Hindu' },
      { beat: 'economy', head: "South Korea's chip exports climb 18% on memory demand", src: 'Yonhap' },
      { beat: 'politics', head: "Taiwan's legislature blocks the defence budget a fourth time", src: 'Reuters' },
    ],
  },
  {
    name: 'Africa',
    note: 'the Sahel, the grid',
    items: [
      { beat: 'disaster', head: 'A boat capsizes on the Niger near Lokoja; 41 dead, 12 missing', src: 'Daily Trust' },
      { beat: 'conflict', head: 'Sudan talks resume in Jeddah as 3.2m are displaced in Darfur', src: 'AFP' },
      { beat: 'economy', head: 'Eskom clears a 40th day without load-shedding as Koeberg returns', src: 'News24' },
      { beat: 'economy', head: 'Kenya holds its rate at 9.5% as the shilling firms', src: 'Reuters' },
    ],
  },
  {
    name: 'Americas',
    note: 'budgets, courts, oil',
    items: [
      { beat: 'politics', head: "Brazil's Congress advances a bill to open the Foz do Amazonas block", src: 'Folha' },
      { beat: 'politics', head: "Mexico's court suspends the judicial election timetable", src: 'El Universal' },
      { beat: 'economy', head: 'Canada ends the federal carbon rebate; premiers split on replacement', src: 'CBC' },
      { beat: 'economy', head: "Chile's Congress passes a higher mining royalty", src: 'La Tercera' },
    ],
  },
  {
    name: 'World',
    note: 'climate, markets, sport',
    items: [
      { beat: 'climate', head: 'COP31 closes with a $12bn top-up for loss and damage', src: 'BBC' },
      { beat: 'science', head: "Starship's 14th flight reaches orbit and lands its booster", src: 'AP' },
      { beat: 'sport', head: 'The 48-team World Cup draw is made in Washington', src: 'ESPN' },
      { beat: 'science', head: 'Webb resolves an atmosphere on a rocky planet 41 light-years away', src: 'Nature' },
    ],
  },
];

export const ALSO = [
  { region: 'Americas', beat: 'economy', text: 'S&P 500 closes at a record 7,142, up 0.6%', src: 'Bloomberg' },
  { region: 'Americas', beat: 'economy', text: 'The 10-year Treasury yields 3.92%, four basis points lower', src: 'Reuters' },
  { region: 'Africa', beat: 'conflict', text: 'Mali says it killed a JNIM commander near Mopti', src: 'AFP' },
  { region: 'Europe', beat: 'politics', text: "Britain's Commons passes the rent bill, 312-268", src: 'BBC' },
  { region: 'World', beat: 'science', text: 'WHO reports 63 H5N1 cases in poultry workers, no cluster', src: 'Reuters' },
  { region: 'Americas', beat: 'disaster', text: 'Floods cut the BR-319 highway in Amazonas for a fifth day', src: 'Folha' },
  { region: 'World', beat: 'economy', text: 'Gold settles at $4,380 an ounce, a third straight record', src: 'Bloomberg' },
  { region: 'Asia-Pacific', beat: 'sport', text: 'India beat Australia by 6 wickets in Adelaide', src: 'ESPN' },
  { region: 'Europe', beat: 'politics', text: "Poland's Sejm rejects the media bill in a second vote", src: 'Reuters' },
  { region: 'World', beat: 'climate', text: 'Antarctic sea ice sets a December low for a fourth year', src: 'Nature' },
];

export const TAPE = [
  ['S&P 500', '7,142', '+0.6%'],
  ['Nasdaq', '24,318', '+1.1%'],
  ['Brent', '$94.20', '+4.8%'],
  ['Gold', '$4,380', '+1.2%'],
  ['BTC', '$86,410', '−2.1%'],
  ['EUR/USD', '1.0712', '−0.3%'],
  ['Nikkei', '41,905', '−0.8%'],
];

export const DATE_CHECK = {
  head: 'DATE CHECK',
  lines: [
    'Every event above happened or was first reported on Friday 4 December 2026; figures are those given in the day\'s reporting.',
    'Left out on purpose: the 2 December OPEC+ meeting, the 3 December Fed minutes and the 1 December G20 sherpa draft, all of which belong to earlier days.',
    'Where a claim is contested, it is attributed: Iran says a mine struck the tanker; the ship\'s manager has not confirmed the cause.',
  ],
};
