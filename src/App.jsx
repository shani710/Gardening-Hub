import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Flower2,
  Leaf,
  Menu,
  Search,
  Shovel,
  Sprout,
  Sun,
  X,
} from 'lucide-react'
import GuideArticle from './GuideArticle.jsx'
import { longGuides } from './guides.js'

const categories = ['All guides', 'Vegetables', 'Flowers', 'Herbs', 'Small spaces']

const articles = [
  {
    category: 'Vegetables',
    title: 'The no-fuss guide to growing tomatoes',
    description: 'A happier harvest starts with good light, steady watering, and a little patience.',
    image:
      'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=1000&q=85',
    region: 'US & UK',
    readTime: '8 min read',
    imageAlt: 'Ripe tomatoes growing on a vine',
  },
  {
    category: 'Flowers',
    title: 'Plant a cutting garden that keeps on giving',
    description: 'Easy-going flowers for armfuls of colour from midsummer to the first frost.',
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85',
    region: 'US & UK',
    readTime: '6 min read',
    imageAlt: 'Soft pink and white flowers in a garden',
  },
  {
    category: 'Small spaces',
    title: 'A tiny balcony, a surprisingly big harvest',
    description: 'Make every pot count with a simple plan for edible container gardening.',
    image:
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1000&q=85',
    region: 'US & UK',
    readTime: '5 min read',
    imageAlt: 'Lush plants growing in containers',
  },
  {
    category: 'Herbs',
    title: 'The kitchen herbs you can grow anywhere',
    description: 'A sunny sill is all you need for fresh flavour, all year round.',
    image:
      'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1000&q=85',
    region: 'US & UK',
    readTime: '4 min read',
    imageAlt: 'Fresh herbs and vegetables ready to cook',
  },
]

const categoryIcons = [
  { name: 'Vegetables', icon: Sprout },
  { name: 'Flowers', icon: Flower2 },
  { name: 'Herbs', icon: Leaf },
  { name: 'Lawn care', icon: Sun },
  { name: 'Pests & problems', icon: Shovel },
]

function App() {
  const [region, setRegion] = useState('US')
  const [activeCategory, setActiveCategory] = useState('All guides')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGuide, setSelectedGuide] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const visibleArticles = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === 'All guides' || article.category === activeCategory
      const matchesQuery =
        !query ||
        `${article.title} ${article.description} ${article.category}`.toLowerCase().includes(query)
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, searchTerm])

  useEffect(() => {
    if (selectedGuide) {
      document.getElementById('full-guide')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [selectedGuide])

  function handleSubscribe(event) {
    event.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  function selectCategory(category) {
    setActiveCategory(category)
    setSearchTerm('')
    setSelectedGuide(longGuides[category] ?? null)
    document.getElementById('guides')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#f8f7f1] text-[#24382b]">
      <div className="bg-[#244a35] px-4 py-2 text-center text-[11px] font-medium tracking-[0.12em] text-white sm:text-xs">
        A LITTLE MORE GROWING, A LITTLE LESS GUESSING
        <span className="mx-2 text-[#bad49d]">✳</span>
        PRACTICAL ADVICE FOR EVERY PATCH
      </div>

      <header className="relative z-20 border-b border-[#e7e6dc] bg-[#f8f7f1]">
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a className="flex items-center gap-2.5" href="#" aria-label="Good Ground home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#315d40] text-[#e5edcf]">
              <Sprout size={20} strokeWidth={1.8} />
            </span>
            <span className="font-display text-[25px] font-semibold tracking-[-0.06em]">
              good ground<span className="text-[#8aa36f]">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-[13px] font-medium text-[#475449] lg:flex">
            <a className="nav-link" href="#guides">Gardening guides</a>
            <a className="nav-link" href="#seasonal">What to grow now</a>
            <a className="nav-link" href="#about">Our approach</a>
          </nav>

          <div className="hidden items-center gap-5 sm:flex">
            <button
              className="flex items-center gap-1.5 text-[12px] font-semibold text-[#4d5d50] transition hover:text-[#315d40]"
              onClick={() => setRegion(region === 'US' ? 'UK' : 'US')}
              aria-label={`Switch region, currently ${region === 'US' ? 'United States' : 'United Kingdom'}`}
            >
              <span className="text-base" aria-hidden="true">{region === 'US' ? '🇺🇸' : '🇬🇧'}</span>
              {region === 'US' ? 'United States' : 'United Kingdom'}
              <ChevronDown size={14} />
            </button>
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-[#dedfd4] text-[#435346] transition hover:border-[#315d40] hover:bg-white"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label={searchOpen ? 'Close search' : 'Open search'}
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X size={17} /> : <Search size={17} />}
            </button>
            <a className="rounded-full bg-[#315d40] px-5 py-3 text-[12px] font-semibold text-white transition hover:bg-[#244a35]" href="#newsletter">
              Get the good stuff
            </a>
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-[#dedfd4]"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Toggle search"
            >
              <Search size={17} />
            </button>
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-[#dedfd4]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {searchOpen && (
          <div className="absolute left-0 right-0 top-full border-b border-[#e7e6dc] bg-[#f8f7f1] px-5 py-4 shadow-lg sm:px-8">
            <label className="mx-auto flex max-w-[760px] items-center gap-3 rounded-full border border-[#dfe1d6] bg-white px-5 py-3">
              <Search size={17} className="shrink-0 text-[#78906b]" />
              <input
                autoFocus
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#99a095]"
                placeholder="What would you like to grow?"
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value)
                  setActiveCategory('All guides')
                  setSelectedGuide(null)
                }}
              />
              <span className="hidden whitespace-nowrap text-[10px] text-[#8d9689] sm:block">Search our guides</span>
            </label>
          </div>
        )}
        {mobileMenuOpen && (
          <nav className="absolute left-0 right-0 top-full flex flex-col gap-1 border-b border-[#e7e6dc] bg-[#f8f7f1] p-5 shadow-lg lg:hidden">
            <a className="rounded-lg px-3 py-3 text-sm hover:bg-white" href="#guides" onClick={() => setMobileMenuOpen(false)}>Gardening guides</a>
            <a className="rounded-lg px-3 py-3 text-sm hover:bg-white" href="#seasonal" onClick={() => setMobileMenuOpen(false)}>What to grow now</a>
            <a className="rounded-lg px-3 py-3 text-sm hover:bg-white" href="#about" onClick={() => setMobileMenuOpen(false)}>Our approach</a>
            <button className="mt-2 flex items-center gap-2 border-t border-[#e7e6dc] px-3 pt-4 text-left text-sm" onClick={() => setRegion(region === 'US' ? 'UK' : 'US')}>
              <span aria-hidden="true">{region === 'US' ? '🇺🇸' : '🇬🇧'}</span>
              Switch to {region === 'US' ? 'United Kingdom' : 'United States'}
              <ChevronDown size={14} />
            </button>
          </nav>
        )}
      </header>

      <main>
        <section className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12 lg:px-12 lg:pb-[76px] lg:pt-[58px]">
          <div className="max-w-[510px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dfe3d5] bg-[#f0f1e8] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#58734e]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#88a76a]" />
              GOOD THINGS GROW HERE
            </div>
            <h1 className="font-display text-[48px] font-medium leading-[1.06] tracking-[-0.055em] text-[#24382b] sm:text-[58px] lg:text-[65px]">
              Grow a little
              <br />
              <span className="italic text-[#78946a]">more good.</span>
            </h1>
            <p className="mt-6 max-w-[440px] text-[15px] leading-[1.8] text-[#697368] sm:text-[16px]">
              Friendly, useful advice for making things grow — wherever you are, and whatever your garden looks like.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a className="inline-flex items-center gap-2 rounded-full bg-[#315d40] px-6 py-4 text-[13px] font-semibold text-white transition hover:bg-[#244a35]" href="#guides">
                Find your next guide <ArrowRight size={15} />
              </a>
              <a className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-[13px] font-semibold text-[#4b5c4d] transition hover:bg-[#eeefe5]" href="#seasonal">
                This season <ArrowDown size={14} />
              </a>
            </div>
            <div className="mt-10 flex items-center gap-3 border-t border-[#e4e5da] pt-5">
              <div className="flex -space-x-2">
                {['photo-1534528741775-53994a69daeb', 'photo-1500648767791-00dcc994a43e', 'photo-1531123897727-8f129e1688ce'].map((photo) => (
                  <img key={photo} className="h-8 w-8 rounded-full border-2 border-[#f8f7f1] object-cover" src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=80&h=80&q=80`} alt="" />
                ))}
              </div>
              <p className="text-[11px] text-[#6f796d]">
                <span className="font-semibold text-[#354a38]">For curious growers</span>
                <br />in every kind of garden
              </p>
            </div>
          </div>

          <div className="relative min-h-[340px] sm:min-h-[430px] lg:min-h-[490px]">
            <img
              className="absolute inset-0 h-full w-full rounded-[5px] object-cover object-center"
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1600&q=90"
              alt="A sunlit garden filled with lush green plants"
            />
            <div className="absolute inset-0 rounded-[5px] bg-gradient-to-t from-[#13271d]/55 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between sm:bottom-7 sm:left-7 sm:right-7">
              <div className="max-w-[280px] text-white">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e3eac9]">A garden for everyone</span>
                <p className="mt-2 font-display text-[23px] leading-tight sm:text-[28px]">Start where you are.<br />Grow what you love.</p>
              </div>
              <a href="#about" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/55 text-white transition hover:bg-white hover:text-[#315d40]" aria-label="Learn more about Good Ground">
                <ArrowUpRight size={19} />
              </a>
            </div>
            <div className="absolute -left-4 top-8 hidden items-center gap-3 rounded-full bg-[#f8f7f1] px-4 py-3 shadow-md sm:flex lg:-left-7">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e9eddc] text-[#57794e]"><Leaf size={17} /></span>
              <span className="pr-1 text-[11px] font-semibold leading-tight text-[#3b4c3c]">Grow at your<br />own pace</span>
            </div>
          </div>
        </section>

        <section id="seasonal" className="bg-[#edf0e5]">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
            <div className="flex items-start gap-4 sm:items-center">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#dfe7d1] text-[#58764b]"><Sun size={21} strokeWidth={1.7} /></span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#78886d]">A little note from the garden</p>
                <h2 className="mt-1 font-display text-[22px] tracking-[-0.025em] sm:text-[25px]">December is for dreaming, planning &amp; winter care.</h2>
                <p className="mt-1.5 text-[12px] text-[#727c6e]">
                  {region === 'US' ? 'For your USDA hardiness zone' : 'For your UK growing region'} — there’s still plenty to do.
                </p>
              </div>
            </div>
            <a href="#guides" className="inline-flex items-center gap-2 self-start text-[12px] font-semibold text-[#395942] transition hover:gap-3 md:self-center">
              Your seasonal checklist <ArrowRight size={15} />
            </a>
          </div>
        </section>

        <section id="guides" className="mx-auto max-w-[1320px] px-5 py-[70px] sm:px-8 sm:py-[84px] lg:px-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#849272]">A good place to start</p>
              <h2 className="mt-2 font-display text-[35px] font-medium tracking-[-0.045em] sm:text-[43px]">A few of our favourites.</h2>
            </div>
            <a href="#guides" className="mb-1 inline-flex items-center gap-2 text-[12px] font-semibold text-[#48604b] transition hover:gap-3">
              Browse all guides <ArrowRight size={15} />
            </a>
          </div>

          <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category)
                  setSearchTerm('')
                  setSelectedGuide(longGuides[category] ?? null)
                }}
                className={`whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] font-semibold transition ${
                  activeCategory === category
                    ? 'bg-[#315d40] text-white'
                    : 'border border-[#e0e2d7] bg-transparent text-[#667165] hover:border-[#97aa85] hover:bg-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {visibleArticles.length ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleArticles.map((article) => {
                const cardContent = (
                  <>
                    <div className="relative aspect-[1.24/1] overflow-hidden rounded-[4px] bg-[#e8e9df]">
                      <img className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" src={article.image} alt={article.imageAlt} />
                      <span className="absolute left-3 top-3 rounded-full bg-[#f8f7f1]/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-[#456046]">{article.category}</span>
                    </div>
                    <div className="pt-4">
                      <div className="flex items-center gap-2 text-[10px] text-[#899184]">
                        <span>{article.region}</span><span className="h-0.5 w-0.5 rounded-full bg-[#9da496]" /><span>{article.readTime}</span>
                      </div>
                      <h3 className="mt-2.5 font-display text-[21px] leading-[1.2] tracking-[-0.025em] text-[#2d4032] transition group-hover:text-[#66815e]">{article.title}</h3>
                      <p className="mt-2 text-[11px] leading-[1.7] text-[#7a8278]">{article.description}</p>
                    </div>
                  </>
                )
                return (
                  <article key={article.title} className="group min-w-0">
                    {longGuides[article.category] ? (
                      <button
                        className="block w-full text-left"
                        onClick={() => setSelectedGuide(longGuides[article.category])}
                        aria-label={`Read full guide: ${article.title}`}
                      >
                        {cardContent}
                      </button>
                    ) : (
                      <a href="#newsletter" className="block">{cardContent}</a>
                    )}
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="mt-7 rounded-md border border-dashed border-[#d8dccf] px-6 py-14 text-center">
              <p className="font-display text-xl">No guides found just yet.</p>
              <p className="mt-2 text-sm text-[#7a8278]">Try another search or choose a different topic.</p>
              <button className="mt-4 text-xs font-semibold text-[#456046] underline underline-offset-4" onClick={() => { setSearchTerm(''); setActiveCategory('All guides') }}>Show all guides</button>
            </div>
          )}

          {selectedGuide && (
            <GuideArticle
              guide={selectedGuide}
              region={region}
              onClose={() => setSelectedGuide(null)}
            />
          )}
        </section>

        <section className="bg-[#315d40] text-[#f6f6ed]">
          <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-12 lg:py-[76px]">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#c1d0ab]">Find your kind of growing</p>
              <h2 className="mt-3 max-w-[420px] font-display text-[38px] leading-[1.11] tracking-[-0.04em] sm:text-[46px]">Every garden has a good beginning.</h2>
              <p className="mt-4 max-w-[390px] text-[13px] leading-[1.8] text-[#d4ddce]">From a windowsill of herbs to a backyard full of blooms, there’s a little something to help you get growing.</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {categoryIcons.map(({ name, icon: Icon }, index) => (
                <button key={name} onClick={() => selectCategory(name === 'Lawn care' || name === 'Pests & problems' ? 'All guides' : name)} className={`group flex items-center justify-between border-b border-white/20 py-4 text-left transition hover:border-[#c0d69f] ${index === 4 ? 'sm:col-span-2' : ''}`}>
                  <span className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[#d3dfc1] transition group-hover:bg-white/20"><Icon size={17} strokeWidth={1.7} /></span>
                    <span className="text-[13px] font-medium">{name}</span>
                  </span>
                  <ArrowUpRight size={16} className="text-[#bdcfaa] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto grid max-w-[1320px] gap-9 px-5 py-14 sm:px-8 sm:py-[72px] md:grid-cols-3 lg:px-12">
          {[
            { number: '01', title: 'Advice that fits real life.', text: 'No perfect plots or fancy kit required. Just useful tips you can actually put into practice.' },
            { number: '02', title: 'Made for where you grow.', text: 'Seasonal advice for US hardiness zones and UK growing regions, so the timing makes sense.' },
            { number: '03', title: 'A little better, every day.', text: 'Gardening is a journey, not a race. Learn something new, try it out, and see what happens.' },
          ].map((item) => (
            <div key={item.number} className="border-t border-[#dfe1d6] pt-5">
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#8da07a]">{item.number} / OUR ROOTS</span>
              <h3 className="mt-4 font-display text-[22px] tracking-[-0.02em]">{item.title}</h3>
              <p className="mt-2.5 max-w-[300px] text-[12px] leading-[1.8] text-[#7a8278]">{item.text}</p>
            </div>
          ))}
        </section>

        <section id="newsletter" className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
          <div className="mx-auto grid max-w-[1230px] overflow-hidden rounded-[5px] bg-[#eeefe5] md:grid-cols-[1fr_0.82fr]">
            <div className="px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#728465]"><span className="h-1.5 w-1.5 rounded-full bg-[#87a56e]" /> A note from us to you</span>
              <h2 className="mt-3 max-w-[440px] font-display text-[33px] leading-[1.14] tracking-[-0.04em] sm:text-[39px]">A little good in your inbox.</h2>
              <p className="mt-3 max-w-[420px] text-[12px] leading-[1.8] text-[#737c70]">Seasonal growing tips, fresh ideas and a free planting calendar, delivered with care.</p>
              <form className="mt-6 flex max-w-[480px] flex-col gap-2 sm:flex-row" onSubmit={handleSubscribe}>
                <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
                <input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" className="min-w-0 flex-1 rounded-full border border-[#d8dccf] bg-[#f8f7f1] px-5 py-3.5 text-[12px] outline-none transition placeholder:text-[#9ba196] focus:border-[#78946a]" />
                <button className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#315d40] px-5 py-3.5 text-[11px] font-semibold text-white transition hover:bg-[#244a35]" type="submit">
                  {subscribed ? <>You’re on the list <Check size={14} /></> : <>Count me in <ArrowRight size={14} /></>}
                </button>
              </form>
              {subscribed && <p className="mt-3 text-[11px] font-medium text-[#456046]" role="status">Thanks for joining us — your planting calendar is on its way.</p>}
              {!subscribed && <p className="mt-2.5 text-[9px] text-[#8a9186]">No spam, just the good stuff. Unsubscribe whenever.</p>}
            </div>
            <div className="relative hidden min-h-[270px] md:block">
              <img className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=85" alt="A leafy garden in the afternoon sun" />
              <div className="absolute inset-0 bg-[#203d2c]/20" />
              <div className="absolute bottom-5 right-5 rounded-[3px] bg-[#f8f7f1] px-5 py-4 shadow-lg">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#879477]">Our little gift</p>
                <p className="mt-1 font-display text-[18px] text-[#314334]">The seasonal planting calendar</p>
                <p className="mt-1 text-[10px] text-[#7b8478]">A year of good things to grow</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e2e4d9]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <a className="flex items-center gap-2 font-display text-[19px] font-semibold tracking-[-0.05em]" href="#">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#315d40] text-[#e5edcf]"><Sprout size={15} /></span>
            good ground<span className="-ml-2 text-[#8aa36f]">.</span>
          </a>
          <p className="text-[10px] text-[#858d80]">A little more growing, a little less guessing. © 2026 Good Ground.</p>
          <div className="flex gap-5 text-[10px] font-medium text-[#677367]">
            <a className="transition hover:text-[#315d40]" href="#about">About</a>
            <a className="transition hover:text-[#315d40]" href="#newsletter">Contact</a>
            <a className="transition hover:text-[#315d40]" href="#newsletter">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
