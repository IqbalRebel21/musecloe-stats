// Brasil em Números — every figure below was read from a named official source
// on 28 November 2026 and carries its year. Nothing here is invented: where a
// value is a modelled estimate the site says so, and the Sources page lists
// the publisher of every number.
//
// Sources key: IBGE = Instituto Brasileiro de Geografia e Estatística;
// WB WDI = World Bank, World Development Indicators; UNDP = United Nations
// Development Programme; ILOSTAT = International Labour Organization.

export const CHECKED = '28 November 2026';

export const KEY = [
  { label: 'Population', value: '213.4m', sub: 'IBGE estimate, 1 July 2025 · 7th largest in the world', change: '+0.4% a year', good: true },
  { label: 'GDP', value: '$2.28tn', sub: 'World Bank, 2025 · 9th largest economy', change: '+2.3% in 2025', good: true },
  { label: 'GDP per person', value: '$10,713', sub: 'World Bank, 2025 · current US$', change: '+4.3% on 2024', good: true },
  { label: 'Unemployment', value: '5.6%', sub: 'IBGE PNAD Contínua, Q3 2025 · lowest since the series began in 2012', change: '−0.8 pts on a year ago', good: true },
  { label: 'Inflation (IPCA)', value: '5.0%', sub: 'Consumer prices, 2025 · World Bank / IBGE', change: 'Target centre 3.0%', good: false },
  { label: 'Life expectancy', value: '76.6 yrs', sub: 'IBGE Complete Life Tables, 2024', change: '+2.5 months on 2023', good: true },
  { label: 'Human Development Index', value: '0.786', sub: 'UNDP Human Development Report, 2023 · high human development', change: 'Rank 89 of 193', good: true },
  { label: 'Internet users', value: '84.5%', sub: 'of the population, 2024 · World Bank', change: 'From 2.9% in 2000', good: true },
];

// Real GDP growth, % a year — World Bank WDI (NY.GDP.MKTP.KD.ZG)
export const GDP_GROWTH = [
  { year: 2015, v: -3.5 }, { year: 2016, v: -3.3 }, { year: 2017, v: 1.3 },
  { year: 2018, v: 1.8 }, { year: 2019, v: 1.2 }, { year: 2020, v: -3.3 },
  { year: 2021, v: 4.8 }, { year: 2022, v: 3.0 }, { year: 2023, v: 3.2 },
  { year: 2024, v: 3.4 }, { year: 2025, v: 2.3 },
];

// GDP, current US$ billions — World Bank WDI (NY.GDP.MKTP.CD)
export const GDP_LEVEL = [
  { year: 2015, v: 1802 }, { year: 2016, v: 1796 }, { year: 2017, v: 2064 },
  { year: 2018, v: 1917 }, { year: 2019, v: 1873 }, { year: 2020, v: 1476 },
  { year: 2021, v: 1671 }, { year: 2022, v: 1952 }, { year: 2023, v: 2191 },
  { year: 2024, v: 2186 }, { year: 2025, v: 2280 },
];

// Employment by sector, % of workers, 2024 — ILOSTAT (via Destatis country profile)
export const SECTORS = [
  { name: 'Services', v: 72.0, note: 'Trade, transport, finance, public services' },
  { name: 'Industry', v: 20.3, note: 'Manufacturing, mining, construction, utilities' },
  { name: 'Agriculture', v: 7.7, note: 'Farming, forestry and fishing' },
];

// Population by region, millions — IBGE Census 2022 (sums to 203.08m)
export const REGIONS = [
  { name: 'Southeast', v: 84.84, states: 4, note: 'São Paulo, Rio de Janeiro, Minas Gerais, Espírito Santo' },
  { name: 'Northeast', v: 54.66, states: 9, note: 'Bahia, Pernambuco, Ceará and six more' },
  { name: 'South', v: 29.94, states: 3, note: 'Paraná, Rio Grande do Sul, Santa Catarina' },
  { name: 'North', v: 17.35, states: 7, note: 'Amazonas, Pará and five more' },
  { name: 'Central-West', v: 16.29, states: 4, note: 'Goiás, Mato Grosso, Mato Grosso do Sul, Distrito Federal' },
];

// The 27 federative units. Population = IBGE Census 2022 (1 Aug 2022).
// Area = IBGE (km²). GDP share = IBGE Regional Accounts 2023, where published.
export const STATES = [
  { uf: 'AC', name: 'Acre', capital: 'Rio Branco', region: 'North', pop: 830018, area: 164123 },
  { uf: 'AL', name: 'Alagoas', capital: 'Maceió', region: 'Northeast', pop: 3127683, area: 27778 },
  { uf: 'AP', name: 'Amapá', capital: 'Macapá', region: 'North', pop: 733759, area: 142828 },
  { uf: 'AM', name: 'Amazonas', capital: 'Manaus', region: 'North', pop: 3941613, area: 1559159 },
  { uf: 'BA', name: 'Bahia', capital: 'Salvador', region: 'Northeast', pop: 14141626, area: 564733 },
  { uf: 'CE', name: 'Ceará', capital: 'Fortaleza', region: 'Northeast', pop: 8794957, area: 148920 },
  { uf: 'DF', name: 'Distrito Federal', capital: 'Brasília', region: 'Central-West', pop: 2817381, area: 5760 },
  { uf: 'ES', name: 'Espírito Santo', capital: 'Vitória', region: 'Southeast', pop: 3833712, area: 46095, gdpShare: 1.9, gdpBrl: 209.8 },
  { uf: 'GO', name: 'Goiás', capital: 'Goiânia', region: 'Central-West', pop: 7056495, area: 340111 },
  { uf: 'MA', name: 'Maranhão', capital: 'São Luís', region: 'Northeast', pop: 6776699, area: 331937 },
  { uf: 'MT', name: 'Mato Grosso', capital: 'Cuiabá', region: 'Central-West', pop: 3658649, area: 903366 },
  { uf: 'MS', name: 'Mato Grosso do Sul', capital: 'Campo Grande', region: 'Central-West', pop: 2757013, area: 357145 },
  { uf: 'MG', name: 'Minas Gerais', capital: 'Belo Horizonte', region: 'Southeast', pop: 20539989, area: 586514, gdpShare: 8.9, gdpBrl: 972.0 },
  { uf: 'PA', name: 'Pará', capital: 'Belém', region: 'North', pop: 8120131, area: 1245871 },
  { uf: 'PB', name: 'Paraíba', capital: 'João Pessoa', region: 'Northeast', pop: 3974687, area: 56469 },
  { uf: 'PR', name: 'Paraná', capital: 'Curitiba', region: 'South', pop: 11444380, area: 199307 },
  { uf: 'PE', name: 'Pernambuco', capital: 'Recife', region: 'Northeast', pop: 9058931, area: 98149 },
  { uf: 'PI', name: 'Piauí', capital: 'Teresina', region: 'Northeast', pop: 3271199, area: 251577 },
  { uf: 'RJ', name: 'Rio de Janeiro', capital: 'Rio de Janeiro', region: 'Southeast', pop: 16055174, area: 43750, gdpShare: 10.7, gdpBrl: 1172.9 },
  { uf: 'RN', name: 'Rio Grande do Norte', capital: 'Natal', region: 'Northeast', pop: 3302729, area: 52811 },
  { uf: 'RS', name: 'Rio Grande do Sul', capital: 'Porto Alegre', region: 'South', pop: 10882965, area: 281730 },
  { uf: 'RO', name: 'Rondônia', capital: 'Porto Velho', region: 'North', pop: 1581196, area: 237590 },
  { uf: 'RR', name: 'Roraima', capital: 'Boa Vista', region: 'North', pop: 636707, area: 224300 },
  { uf: 'SC', name: 'Santa Catarina', capital: 'Florianópolis', region: 'South', pop: 7610361, area: 95736 },
  { uf: 'SP', name: 'São Paulo', capital: 'São Paulo', region: 'Southeast', pop: 44411238, area: 248219, gdpShare: 31.5, gdpBrl: 3444.8 },
  { uf: 'SE', name: 'Sergipe', capital: 'Aracaju', region: 'Northeast', pop: 2210004, area: 21915 },
  { uf: 'TO', name: 'Tocantins', capital: 'Palmas', region: 'North', pop: 1511460, area: 277720 },
];

// Largest municipalities — IBGE population estimates, 1 July 2025
export const CITIES = [
  { name: 'São Paulo', state: 'SP', pop: 11904961, note: 'Largest city in the Americas' },
  { name: 'Rio de Janeiro', state: 'RJ', pop: 6730729, note: 'Former capital, 1565–1960' },
  { name: 'Belo Horizonte', state: 'MG', pop: 2415872, note: 'Capital of Minas Gerais' },
];

// Latest releases from IBGE's news agency, November–December 2025
export const RELEASES = [
  { date: '4 Dec 2025', title: 'GDP virtually stable (+0.1%) in the third quarter of 2025', source: 'IBGE · Quarterly National Accounts' },
  { date: '3 Dec 2025', title: '8.6 million people left poverty between 2023 and 2024', source: 'IBGE · Summary of Social Indicators' },
  { date: '28 Nov 2025', title: 'Life expectancy reaches 76.6 years in 2024', source: 'IBGE · Complete Life Tables' },
  { date: '28 Nov 2025', title: 'Unemployment at 5.4% in the quarter ended in October — lowest since 2012', source: 'IBGE · Monthly Continuous PNAD' },
  { date: '14 Nov 2025', title: 'GDP grew in all 27 states in 2023', source: 'IBGE · Regional Accounts' },
];

export const SOCIETY = [
  { label: 'Fertility rate', value: '1.61', unit: 'births per woman', source: 'World Bank, 2024', note: 'Below replacement level (2.1) since 2005.' },
  { label: 'Population 60 and over', value: '34.1m', unit: 'people', source: 'IBGE, 2024', note: 'Up from 22m in 2012 — Brazil is ageing fast.' },
  { label: 'Grain production', value: '346.1m t', unit: 'tonnes', source: 'IBGE LSPA, 2025', note: 'Record harvest, +18.2% on 2024.' },
  { label: 'Poverty', value: '−8.6m', unit: 'people', source: 'IBGE, 2023–2024', note: 'People who left poverty on the World Bank line.' },
  { label: 'School attendance, ages 0–3', value: '39.7%', unit: 'gross rate', source: 'IBGE, 2024', note: 'Up more than 9 points since the series began.' },
  { label: 'Labour force participation', value: '63.1%', unit: 'ages 15+', source: 'World Bank, 2025', note: 'Employment-to-population ratio 59.4%.' },
];

export const SOURCES = [
  { fig: 'Population, GDP, GDP per capita, inflation, fertility, internet users', pub: 'World Bank — World Development Indicators', year: '2025 (latest published)', link: 'data.worldbank.org' },
  { fig: 'Unemployment, life expectancy, poverty, school attendance, grain output, regional GDP', pub: 'IBGE — PNAD Contínua, Life Tables, Social Indicators, LSPA, Regional Accounts', year: '2023–2025', link: 'ibge.gov.br' },
  { fig: 'State and municipal populations', pub: 'IBGE — Census 2022 and population estimates, 1 July 2025', year: '2022 / 2025', link: 'ibge.gov.br' },
  { fig: 'Human Development Index', pub: 'UNDP — Human Development Report', year: '2023', link: 'hdr.undp.org' },
  { fig: 'Employment by sector', pub: 'ILOSTAT via Destatis Statistical Country Profile: Brazil', year: '2024', link: 'destatis.de' },
  { fig: 'GDP growth and levels, 2015–2025', pub: 'World Bank WDI, cross-checked with IMF World Economic Outlook', year: '2025', link: 'imf.org' },
];

export const fmt = (n) => n.toLocaleString('en-US');
export const fmtM = (n) => (n / 1e6).toFixed(1) + 'm';
