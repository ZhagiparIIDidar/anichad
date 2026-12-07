const GENRES = [
  { mal_id: 1, name: 'Action' },
  { mal_id: 2, name: 'Adventure' },
  { mal_id: 4, name: 'Comedy' },
  { mal_id: 8, name: 'Drama' },
  { mal_id: 10, name: 'Fantasy' },
  { mal_id: 14, name: 'Horror' },
  { mal_id: 7, name: 'Mystery' },
  { mal_id: 22, name: 'Romance' },
  { mal_id: 24, name: 'Sci-Fi' },
  { mal_id: 36, name: 'Slice of Life' },
  { mal_id: 30, name: 'Sports' },
  { mal_id: 37, name: 'Supernatural' },
  { mal_id: 41, name: 'Suspense' },
]
const G = Object.fromEntries(GENRES.map((g) => [g.name, g]))

const RAW = [
  [5114, 'Fullmetal Alchemist: Brotherhood', 'Fullmetal Alchemist: Brotherhood', 2009, 9.1, 64, 'TV', 'Finished Airing', ['Action', 'Adventure', 'Drama', 'Fantasy'], 'Два брата-алхимика ищут философский камень, чтобы вернуть свои тела после неудачной попытки воскресить мать.'],
  [9253, 'Steins;Gate', 'Steins;Gate', 2011, 9.07, 24, 'TV', 'Finished Airing', ['Drama', 'Sci-Fi', 'Suspense'], 'Самопровозглашённый безумный учёный случайно изобретает способ отправлять сообщения в прошлое.'],
  [16498, 'Shingeki no Kyojin', 'Attack on Titan', 2013, 8.55, 25, 'TV', 'Finished Airing', ['Action', 'Drama', 'Suspense'], 'Человечество живёт за огромными стенами, спасаясь от титанов. Эрен клянётся уничтожить их всех.'],
  [1535, 'Death Note', 'Death Note', 2006, 8.62, 37, 'TV', 'Finished Airing', ['Supernatural', 'Suspense', 'Mystery'], 'Школьник находит тетрадь, которая убивает любого, чьё имя в неё записано.'],
  [1, 'Cowboy Bebop', 'Cowboy Bebop', 1998, 8.75, 26, 'TV', 'Finished Airing', ['Action', 'Sci-Fi', 'Drama'], 'Команда охотников за головами путешествует по Солнечной системе в 2071 году.'],
  [11061, 'Hunter x Hunter (2011)', 'Hunter x Hunter', 2011, 9.03, 148, 'TV', 'Finished Airing', ['Action', 'Adventure', 'Fantasy'], 'Гон отправляется на экзамен охотников, чтобы найти своего отца.'],
  [20, 'Naruto', 'Naruto', 2002, 8.0, 220, 'TV', 'Finished Airing', ['Action', 'Adventure', 'Fantasy'], 'Юный ниндзя мечтает стать Хокаге и заслужить признание своей деревни.'],
  [21, 'One Piece', 'One Piece', 1999, 8.72, null, 'TV', 'Currently Airing', ['Action', 'Adventure', 'Fantasy'], 'Луффи и его команда пиратов ищут легендарное сокровище One Piece.'],
  [38000, 'Kimetsu no Yaiba', 'Demon Slayer', 2019, 8.45, 26, 'TV', 'Finished Airing', ['Action', 'Fantasy', 'Supernatural'], 'Танджиро становится истребителем демонов, чтобы вернуть сестре человеческий облик.'],
  [40748, 'Jujutsu Kaisen', 'Jujutsu Kaisen', 2020, 8.6, 24, 'TV', 'Finished Airing', ['Action', 'Fantasy', 'Supernatural'], 'Школьник съедает палец проклятого духа и попадает в мир магов.'],
  [32281, 'Kimi no Na wa.', 'Your Name.', 2016, 8.83, 1, 'Movie', 'Finished Airing', ['Drama', 'Romance', 'Supernatural'], 'Парень из Токио и девушка из деревни загадочным образом меняются телами.'],
  [199, 'Sen to Chihiro no Kamikakushi', 'Spirited Away', 2001, 8.77, 1, 'Movie', 'Finished Airing', ['Adventure', 'Fantasy', 'Supernatural'], 'Девочка попадает в мир духов и работает в бане, чтобы спасти родителей.'],
  [30276, 'One Punch Man', 'One Punch Man', 2015, 8.49, 12, 'TV', 'Finished Airing', ['Action', 'Comedy'], 'Герой побеждает любого врага одним ударом и страдает от скуки.'],
  [31964, 'Boku no Hero Academia', 'My Hero Academia', 2016, 7.86, 13, 'TV', 'Finished Airing', ['Action'], 'Мальчик без суперсилы мечтает стать величайшим героем.'],
  [19, 'Monster', 'Monster', 2004, 8.88, 74, 'TV', 'Finished Airing', ['Drama', 'Mystery', 'Suspense'], 'Хирург спасает мальчика, который вырастает серийным убийцей, и начинает его преследовать.'],
  [28851, 'Koe no Katachi', 'A Silent Voice', 2016, 8.93, 1, 'Movie', 'Finished Airing', ['Drama'], 'Бывший задира пытается искупить вину перед глухой одноклассницей.'],
  [37521, 'Vinland Saga', 'Vinland Saga', 2019, 8.75, 24, 'TV', 'Finished Airing', ['Action', 'Adventure', 'Drama'], 'Молодой викинг мстит убийце своего отца, служа в его же отряде.'],
  [23273, 'Shigatsu wa Kimi no Uso', 'Your Lie in April', 2014, 8.64, 22, 'TV', 'Finished Airing', ['Drama', 'Romance'], 'Пианист, переставший слышать музыку, встречает яркую скрипачку.'],
  [20583, 'Haikyuu!!', 'Haikyu!!', 2014, 8.44, 25, 'TV', 'Finished Airing', ['Sports', 'Comedy'], 'Невысокий школьник мечтает стать звездой волейбола.'],
  [35849, 'Darling in the FranXX', 'DARLING in the FRANXX', 2018, 7.18, 24, 'TV', 'Finished Airing', ['Action', 'Drama', 'Romance', 'Sci-Fi'], 'Подростки пилотируют гигантских роботов, чтобы защитить остатки человечества.'],
  [33352, 'Violet Evergarden', 'Violet Evergarden', 2018, 8.68, 13, 'TV', 'Finished Airing', ['Drama', 'Fantasy', 'Slice of Life'], 'Бывшая солдатка пишет письма за других и учится понимать чувства.'],
  [34599, 'Made in Abyss', 'Made in Abyss', 2017, 8.65, 13, 'TV', 'Finished Airing', ['Adventure', 'Drama', 'Fantasy', 'Mystery'], 'Девочка спускается в загадочную бездну в поисках матери.'],
  [22319, 'Tokyo Ghoul', 'Tokyo Ghoul', 2014, 7.79, 12, 'TV', 'Finished Airing', ['Action', 'Horror', 'Supernatural'], 'Студент становится наполовину гулем и вынужден жить в двух мирах.'],
  [37779, 'Yakusoku no Neverland', 'The Promised Neverland', 2019, 8.48, 12, 'TV', 'Finished Airing', ['Mystery', 'Sci-Fi', 'Suspense'], 'Дети из приюта узнают страшную правду о своём доме и планируют побег.'],
  [36456, 'Boku no Hero Academia 3rd Season', 'My Hero Academia Season 3', 2018, 8.0, 25, 'TV', 'Finished Airing', ['Action'], 'Ученики академии героев сталкиваются с Лигой злодеев.'],
  [31043, 'Boku dake ga Inai Machi', 'Erased', 2016, 8.29, 12, 'TV', 'Finished Airing', ['Mystery', 'Supernatural', 'Suspense'], 'Мужчина возвращается в детство, чтобы предотвратить похищение одноклассницы.'],
  [50265, 'Spy x Family', 'Spy x Family', 2022, 8.49, 12, 'TV', 'Finished Airing', ['Action', 'Comedy'], 'Шпион, убийца и телепатка изображают обычную семью.'],
  [52991, 'Sousou no Frieren', "Frieren: Beyond Journey's End", 2023, 9.3, 28, 'TV', 'Finished Airing', ['Adventure', 'Drama', 'Fantasy'], 'Эльфийка-маг заново проходит путь своего отряда после смерти друзей.'],
  [44511, 'Chainsaw Man', 'Chainsaw Man', 2022, 8.48, 12, 'TV', 'Finished Airing', ['Action', 'Fantasy', 'Horror'], 'Бедный парень сливается с демоном-бензопилой и работает охотником на демонов.'],
  [164, 'Mononoke Hime', 'Princess Mononoke', 1997, 8.67, 1, 'Movie', 'Finished Airing', ['Action', 'Adventure', 'Fantasy'], 'Принц оказывается втянут в войну людей и лесных богов.'],
  [431, 'Howl no Ugoku Shiro', "Howl's Moving Castle", 2004, 8.66, 1, 'Movie', 'Finished Airing', ['Adventure', 'Fantasy', 'Romance'], 'Заколдованная девушка находит приют в шагающем замке волшебника.'],
  [918, 'Gintama', 'Gintama', 2006, 8.94, 201, 'TV', 'Finished Airing', ['Action', 'Comedy', 'Sci-Fi'], 'Самурай-разгильдяй берётся за любую работу в Эдо, захваченном пришельцами.'],
  [2904, 'Code Geass: Hangyaku no Lelouch R2', 'Code Geass: Lelouch of the Rebellion R2', 2008, 8.91, 25, 'TV', 'Finished Airing', ['Action', 'Drama', 'Sci-Fi'], 'Принц-изгнанник с силой абсолютного приказа продолжает восстание против империи.'],
  [4181, 'Clannad: After Story', 'Clannad: After Story', 2008, 8.93, 24, 'TV', 'Finished Airing', ['Drama', 'Romance', 'Slice of Life'], 'История взросления Томои и Нагисы после окончания школы.'],
  [32182, 'Mob Psycho 100', 'Mob Psycho 100', 2016, 8.48, 12, 'TV', 'Finished Airing', ['Action', 'Comedy', 'Supernatural'], 'Школьник-экстрасенс пытается жить обычной жизнью и сдерживать свои силы.'],
  [6547, 'Angel Beats!', 'Angel Beats!', 2010, 8.06, 13, 'TV', 'Finished Airing', ['Drama', 'Supernatural'], 'Парень просыпается в загробной школе и вступает в отряд, борющийся с судьбой.'],
  [10087, 'Fate/Zero', 'Fate/Zero', 2011, 8.27, 13, 'TV', 'Finished Airing', ['Action', 'Fantasy', 'Supernatural'], 'Семь магов и их героические духи сражаются за Святой Грааль.'],
  [99999, 'Mysterious Untitled Project', null, null, null, null, 'TV', 'Not yet aired', ['Mystery'], null],
]

const COLORS = ['#FF7A00', '#2B2B2B', '#E85D04', '#6C584C', '#9C6644', '#D9480F']

function poster(title, i) {
  const bg = COLORS[i % COLORS.length]
  const words = title.split(' ')
  const lines = []
  let line = ''
  for (const w of words) {
    if ((line + ' ' + w).trim().length > 14) {
      lines.push(line.trim())
      line = w
    } else line += ' ' + w
  }
  lines.push(line.trim())
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const text = lines
    .slice(0, 4)
    .map((l, k) => `<text x="112" y="${150 + k * 30}" font-family="sans-serif" font-size="22" font-weight="700" fill="#FFF8F0" text-anchor="middle">${esc(l)}</text>`)
    .join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="225" height="320"><rect width="225" height="320" fill="${bg}"/>${text}<text x="112" y="300" font-family="sans-serif" font-size="12" fill="#FFF8F0" opacity="0.7" text-anchor="middle">DEMO</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const ANIME = RAW.map(([mal_id, title, title_english, year, score, episodes, type, status, genres, synopsis], i) => {
  const img = i === RAW.length - 1 ? null : poster(title_english || title, i)
  return {
    mal_id,
    title,
    title_english,
    images: { jpg: { image_url: img, large_image_url: img } },
    type,
    episodes,
    status,
    year,
    score,
    synopsis,
    genres: genres.map((n) => G[n]),
    trailer: { embed_url: null },
  }
})

const PER_PAGE = 12
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

function paginate(list, page) {
  const total = list.length
  const last = Math.max(1, Math.ceil(total / PER_PAGE))
  const data = list.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  return {
    data: { data, pagination: { current_page: page, has_next_page: page < last, last_visible_page: last, items: { count: data.length, total, per_page: PER_PAGE } } },
  }
}

function notFound() {
  const err = new Error('Not found')
  err.response = { status: 404, data: {} }
  return err
}

export const mockJikan = {
  async get(url, { params = {} } = {}) {
    await delay()
    const page = Number(params.page) || 1

    if (url === '/genres/anime') return { data: { data: GENRES } }

    if (url === '/top/anime') {
      return paginate([...ANIME].sort((a, b) => (b.score ?? 0) - (a.score ?? 0)), page)
    }

    if (url === '/anime') {
      const q = (params.q ?? '').toLowerCase()
      const genre = params.genres ? Number(params.genres) : null
      const list = ANIME.filter(
        (a) =>
          (!q || a.title.toLowerCase().includes(q) || (a.title_english ?? '').toLowerCase().includes(q)) &&
          (!genre || a.genres.some((g) => g.mal_id === genre)),
      ).sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
      return paginate(list, page)
    }

    const m = url.match(/^\/anime\/(\d+)$/)
    if (m) {
      const anime = ANIME.find((a) => a.mal_id === Number(m[1]))
      if (!anime) throw notFound()
      return { data: { data: anime } }
    }

    throw notFound()
  },
}
