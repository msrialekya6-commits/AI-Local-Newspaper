
import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Edition = {
  id: string
  name: string
  greeting: string
  language: string
}

type Story = {
  id: number
  category: string
  title: string
  summary: string
  time: string
  visual: string
}

const editions: Edition[] = [
  { id: 'andhra-pradesh', name: 'Andhra Pradesh', greeting: 'Andhra', language: 'te' },
  { id: 'arunachal-pradesh', name: 'Arunachal Pradesh', greeting: 'Arunachal Pradesh', language: 'en' },
  { id: 'assam', name: 'Assam', greeting: 'Assam', language: 'as' },
  { id: 'bihar', name: 'Bihar', greeting: 'Bihar', language: 'hi' },
  { id: 'chhattisgarh', name: 'Chhattisgarh', greeting: 'Chhattisgarh', language: 'hi' },
  { id: 'goa', name: 'Goa', greeting: 'Goa', language: 'kok' },
  { id: 'gujarat', name: 'Gujarat', greeting: 'Gujarat', language: 'gu' },
  { id: 'haryana', name: 'Haryana', greeting: 'Haryana', language: 'hi' },
  { id: 'himachal-pradesh', name: 'Himachal Pradesh', greeting: 'Himachal Pradesh', language: 'hi' },
  { id: 'jharkhand', name: 'Jharkhand', greeting: 'Jharkhand', language: 'hi' },
  { id: 'karnataka', name: 'Karnataka', greeting: 'Karnataka', language: 'kn' },
  { id: 'kerala', name: 'Kerala', greeting: 'Kerala', language: 'ml' },
  { id: 'madhya-pradesh', name: 'Madhya Pradesh', greeting: 'Madhya Pradesh', language: 'hi' },
  { id: 'maharashtra', name: 'Maharashtra', greeting: 'Maharashtra', language: 'mr' },
  { id: 'manipur', name: 'Manipur', greeting: 'Manipur', language: 'mni' },
  { id: 'meghalaya', name: 'Meghalaya', greeting: 'Meghalaya', language: 'en' },
  { id: 'mizoram', name: 'Mizoram', greeting: 'Mizoram', language: 'lus' },
  { id: 'nagaland', name: 'Nagaland', greeting: 'Nagaland', language: 'en' },
  { id: 'odisha', name: 'Odisha', greeting: 'Odisha', language: 'or' },
  { id: 'punjab', name: 'Punjab', greeting: 'Punjab', language: 'pa' },
  { id: 'rajasthan', name: 'Rajasthan', greeting: 'Rajasthan', language: 'hi' },
  { id: 'sikkim', name: 'Sikkim', greeting: 'Sikkim', language: 'ne' },
  { id: 'tamil-nadu', name: 'Tamil Nadu', greeting: 'Tamil Nadu', language: 'ta' },
  { id: 'telangana', name: 'Telangana', greeting: 'Telangana', language: 'te' },
  { id: 'tripura', name: 'Tripura', greeting: 'Tripura', language: 'bn' },
  { id: 'uttar-pradesh', name: 'Uttar Pradesh', greeting: 'Uttar Pradesh', language: 'hi' },
  { id: 'uttarakhand', name: 'Uttarakhand', greeting: 'Uttarakhand', language: 'hi' },
  { id: 'west-bengal', name: 'West Bengal', greeting: 'West Bengal', language: 'bn' },
]

const languages = [
  { id: 'en', name: 'English' },
  { id: 'as', name: 'Assamese' },
  { id: 'bn', name: 'Bengali' },
  { id: 'gu', name: 'Gujarati' },
  { id: 'hi', name: 'Hindi' },
  { id: 'kn', name: 'Kannada' },
  { id: 'kok', name: 'Konkani' },
  { id: 'ml', name: 'Malayalam' },
  { id: 'mni', name: 'Manipuri' },
  { id: 'mr', name: 'Marathi' },
  { id: 'ne', name: 'Nepali' },
  { id: 'or', name: 'Odia' },
  { id: 'pa', name: 'Punjabi' },
  { id: 'ta', name: 'Tamil' },
  { id: 'te', name: 'Telugu' },
  { id: 'lus', name: 'Mizo' },
]

const categories = ['All stories', 'Community', 'Education', 'Business', 'Culture']

const stories: Story[] = [
  {
    id: 1,
    category: 'Community',
    title: 'The people and places shaping life in your neighbourhood',
    summary: 'A sample local-news story for your selected edition. Real headlines will arrive in a later project phase.',
    time: 'Demo story',
    visual: 'story-art--neighborhood',
  },
  {
    id: 2,
    category: 'Education',
    title: 'New ideas bring fresh energy to local classrooms',
    summary: 'A sample education story for your selected edition. This preview does not describe a real event.',
    time: 'Demo story',
    visual: 'story-art--learning',
  },
  {
    id: 3,
    category: 'Business',
    title: 'Small businesses find new ways to grow together',
    summary: 'A sample business story for your selected edition. Connect a news provider in Phase 3.',
    time: 'Demo story',
    visual: 'story-art--market',
  },
  {
    id: 4,
    category: 'Culture',
    title: 'A celebration of the traditions that make each place unique',
    summary: 'A sample culture story for your selected edition. News and translations are not connected yet.',
    time: 'Demo story',
    visual: 'story-art--culture',
  },
]

const stateStorageKey = 'namma-news.selected-state'
const languageStorageKey = 'namma-news.selected-language'

function getSavedEdition(): Edition {
  const savedId = localStorage.getItem(stateStorageKey)
  return editions.find((edition) => edition.id === savedId) ?? editions[0]
}

function getSavedLanguage(defaultLanguage: string): string {
  const savedLanguage = localStorage.getItem(languageStorageKey)
  return languages.some((language) => language.id === savedLanguage)
    ? savedLanguage ?? defaultLanguage
    : defaultLanguage
}

function getSavedBookmarks(): number[] {
  return (localStorage.getItem('namma-news.saved-stories') ?? '')
    .split(',')
    .map(Number)
    .filter((id) => Number.isInteger(id) && stories.some((story) => story.id === id))
}

function App() {
  const [edition, setEdition] = useState(getSavedEdition)

  const [language, setLanguage] = useState(() => {
    const savedEdition = getSavedEdition()
    return getSavedLanguage(savedEdition.language)
  })

  const [category, setCategory] = useState('All stories')
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('')
  const [bookmarks, setBookmarks] = useState(getSavedBookmarks)
  const [showBookmarks, setShowBookmarks] = useState(false)
  const [backendStatus, setBackendStatus] = useState('Checking...')
  const [backendNews, setBackendNews] = useState<any[]>([])

  useEffect(() => {
    localStorage.setItem(stateStorageKey, edition.id)
  }, [edition])

  // Save selected language
  useEffect(() => {
    localStorage.setItem(languageStorageKey, language)
  }, [language])

  // Save bookmarks
  useEffect(() => {
    localStorage.setItem('namma-news.saved-stories', bookmarks.join(','))
  }, [bookmarks])

  // Update browser title
  useEffect(() => {
    document.title = `Hello ${edition.greeting} AI Newspaper`
  }, [edition])

  // Check backend connection
  useEffect(() => {
    fetch('http://127.0.0.1:8000/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Backend request failed')
        }
        return response.json()
      })
      .then((data) => {
        setBackendStatus(
          data.status === 'healthy' ? 'Connected' : 'Not connected'
        )
      })
      .catch(() => {
        setBackendStatus('Not connected')
      })
  }, [])

  // Fetch news from backend when city, state or language changes
  useEffect(() => {
    const selectedLocation = city.trim() || edition.name

    fetch(
      `http://127.0.0.1:8000/news?city=${encodeURIComponent(selectedLocation)}&language=${language}`
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch news')
        }
        return response.json()
      })
      .then((data) => {
        setBackendNews(data.news ?? [])
      })
      .catch((error) => {
        console.error('Error fetching news:', error)
        setBackendNews([])
      })
  }, [edition, language, city])

  const visibleStories = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()

    return stories.filter((story) => {
      const matchesCategory =
        category === 'All stories' || story.category === category

      const matchesSearch =
        query.length === 0 ||
        `${story.title} ${story.summary} ${story.category}`
          .toLocaleLowerCase()
          .includes(query)

      const matchesBookmarks =
        !showBookmarks || bookmarks.includes(story.id)

      return matchesCategory && matchesSearch && matchesBookmarks
    })
  }, [bookmarks, category, search, showBookmarks])

  function changeEdition(id: string) {
    const nextEdition = editions.find((item) => item.id === id)
    if (!nextEdition) return

    setEdition(nextEdition)
    setLanguage(nextEdition.language)
    setCity('')
  }

  function toggleBookmark(id: number) {
    setBookmarks((current) =>
      current.includes(id)
        ? current.filter((bookmark) => bookmark !== id)
        : [...current, id],
    )
  }

  return (
    <main className="newspaper">
      <div className="edition-note">
        <span>BACKEND: {backendStatus}</span>
        <span className="edition-note__dot" />
        PHASE 1 PREVIEW
        <span className="edition-note__divider">/</span>
        SAMPLE STORIES
      </div>

      <header className="masthead">
        <a className="brand" href="#top" aria-label="Hello News home">
          <span className="brand__mark" aria-hidden="true">H</span>
          <span className="brand__word">HELLO<span>NEWS</span></span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a className="main-nav__link main-nav__link--active" href="#latest">
            The latest
          </a>
          <a className="main-nav__link" href="#about">
            Our editions
          </a>
        </nav>

        <button
          className={`saved-button${showBookmarks ? ' saved-button--active' : ''}`}
          type="button"
          aria-pressed={showBookmarks}
          onClick={() => setShowBookmarks((current) => !current)}
        >
          <span aria-hidden="true">♡</span>
          {showBookmarks ? 'All stories' : 'Saved'}
          {bookmarks.length > 0 && (
            <span className="saved-count">{bookmarks.length}</span>
          )}
        </button>
      </header>

      {backendNews.length > 0 && (
        <section className="backend-news">
          <h2>News from Backend</h2>
          {backendNews.map((news, index) => (
            <article key={index}>
              <h3>{news.title}</h3>
              <p>{news.description}</p>
            </article>
          ))}
        </section>
      )}

      {backendNews.length > 0 && (
        <section className="backend-news" id="backend-latest">
          <h2>Latest Local News</h2>

          <div className="backend-news__grid">
            {backendNews.map((news, index) => (
              <article className="backend-news__card" key={index}>
                {news.image && (
                  <img
                    src={news.image}
                    alt={news.title}
                    className="backend-news__image"
                  />
                )}

                <div className="backend-news__content">
                  <h3>{news.title}</h3>
                  <p>{news.description}</p>

                  <small>
                    {news.source} · {news.time
                      ? new Date(news.time).toLocaleDateString()
                      : ''}
                  </small>

                  {news.url && (
                    <a
                      href={news.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read full story →
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="edition-bar" aria-label="Choose your edition">
        <div className="edition-bar__intro">
          <span className="eyebrow">YOUR LOCAL EDITION</span>
          <span className="edition-location">{edition.name}, India</span>
        </div>

        <div className="edition-controls">
          <label className="select-control">
            <span className="sr-only">Choose a state</span>
            <select
              value={edition.id}
              onChange={(event) => changeEdition(event.target.value)}
            >
              {editions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <span className="select-chevron" aria-hidden="true">⌄</span>
          </label>

          <span className="control-divider" aria-hidden="true" />

          <label className="select-control select-control--language">
            <span className="sr-only">Choose your language</span>
            <span className="language-icon" aria-hidden="true">文</span>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              {languages.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <span className="select-chevron" aria-hidden="true">⌄</span>
          </label>
        </div>
      </section>

      <section className="welcome" id="top">
        <div className="welcome__copy">
          <span className="eyebrow">YOUR CITY. YOUR LANGUAGE. YOUR NEWS.</span>
          <h1>
            Hello {edition.greeting}
            <br />
            <span>AI Newspaper</span>
          </h1>
          <p>
            A little closer to home. Stories from {city.trim() || edition.name},
            made for you.
          </p>
        </div>

        <div className="city-search">
          <input
            type="text"
            placeholder="Enter your city (e.g. Guntur)"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
        </div>

        <div className="welcome__art" aria-hidden="true">
          <div className="sun" />
          <div className="welcome__hill welcome__hill--back" />
          <div className="welcome__hill welcome__hill--front" />
          <div className="welcome__window">H</div>
        </div>

        <div className="welcome__issue">
          <span className="welcome__issue-label">THE LOCAL PAPER</span>
          <span>Curious about your corner of the world.</span>
        </div>
      </section>

      <section className="news-section" id="latest">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A FRESH PERSPECTIVE</span>
            <h2>{showBookmarks ? 'Your saved stories' : 'The local read'}</h2>
          </div>

          <label className="search-box">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <span className="sr-only">Search sample stories</span>
            <input
              type="search"
              placeholder="Find a story"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <kbd>/</kbd>
          </label>
        </div>

        <div className="story-toolbar">
          <div className="category-list" aria-label="Filter stories">
            {categories.map((item) => (
              <button
                className={`category-chip${category === item ? ' category-chip--active' : ''}`}
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <span className="story-count">
            {visibleStories.length} STORIES
          </span>
        </div>

        {visibleStories.length > 0 ? (
          <div className="story-grid">
            {visibleStories.map((story, index) => (
              <article
                className={`story-card${index === 0 ? ' story-card--featured' : ''}`}
                key={story.id}
              >
                <div className={`story-art ${story.visual}`} aria-hidden="true">
                  <span className="story-art__label">A LOCAL LENS</span>
                  <span className="story-art__shape" />
                </div>

                <div className="story-card__body">
                  <div className="story-card__meta">
                    <span>{story.category}</span>
                    <span>{story.time}</span>
                  </div>

                  <h3>{story.title}</h3>
                  <p>{story.summary}</p>

                  <div className="story-card__footer">
                    <span className="sample-label">SAMPLE</span>

                    <button
                      className={`bookmark-button${bookmarks.includes(story.id) ? ' bookmark-button--active' : ''}`}
                      type="button"
                      aria-label={`${bookmarks.includes(story.id) ? 'Remove' : 'Save'} story: ${story.title}`}
                      aria-pressed={bookmarks.includes(story.id)}
                      onClick={() => toggleBookmark(story.id)}
                    >
                      {bookmarks.includes(story.id)
                        ? '♥ Saved'
                        : '♡ Save story'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-state__icon" aria-hidden="true">✳</span>
            <h3>No stories found</h3>
            <p>
              {showBookmarks
                ? 'Save a story to find it here.'
                : 'Try another search or category.'}
            </p>

            {(showBookmarks || search || category !== 'All stories') && (
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  setShowBookmarks(false)
                  setSearch('')
                  setCategory('All stories')
                }}
              >
                Show all stories
              </button>
            )}
          </div>
        )}
      </section>

      <footer className="page-footer" id="about">
        <span>
          HELLO<span className="page-footer__brand">NEWS</span> · {edition.name} EDITION
        </span>
        <span>
          Sample content only. Real local news arrives in Phase 3.
        </span>
      </footer>
    </main>
  )
}

export default App
