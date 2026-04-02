import { useEffect, useState } from 'react'
import './App.css'

type PixabayImage = {
  id: number
  tags: string
  webformatURL: string
  likes: number
  views: number
  downloads: number
  user: string
  user_id: number
}

type PixabayResponse = {
  totalHits: number
  hits: PixabayImage[]
}

function App() {
  const [images, setImages] = useState<PixabayImage[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searchInput, setSearchInput] = useState('spring flowers')
  const [searchQuery, setSearchQuery] = useState('spring flowers')
  const [order, setOrder] = useState('popular')
  const [page, setPage] = useState(1)
  const [totalHits, setTotalHits] = useState(0)
  const [perPage, setPerPage] = useState(12)

  const API_KEY = import.meta.env.VITE_PIXABAY_KEY

  const totalPages = Math.ceil(totalHits / perPage)

  const fetchImages = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        `https://pixabay.com/api/?key=${API_KEY}&q=${searchQuery}&image_type=photo&per_page=${perPage}&page=${page}&order=${order}&safesearch=true`
      )

      if (!response.ok) {
        throw new Error('Помилка завантаження')
      }

      const data: PixabayResponse = await response.json()

      setImages(data.hits)
      setTotalHits(data.totalHits)
    } catch (err) {
      setError('Не вдалося завантажити зображення')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchImages()
  }, [searchQuery, order, page, perPage])

  const handleSearch = () => {
    setPage(1)
    setSearchQuery(searchInput)
  }

  const handlePopularQuery = (query: string) => {
    setSearchInput(query)
    setSearchQuery(query)
    setPage(1)
  }
  const handleReset = () => {
  setSearchInput('spring flowers')
  setSearchQuery('spring flowers')
  setPage(1)
}

  const handlePerPageChange = (value: number) => {
    setPerPage(value)
    setPage(1)
  }

  const nextPage = () => {
    if (page < totalPages) {
      setPage(page + 1)
      window.scrollTo(0, 0)
    }
  }

  const prevPage = () => {
    if (page > 1) {
      setPage(page - 1)
      window.scrollTo(0, 0)
    }
  }

  return (
    <div className="page">
      <header className="hero">
        <h1>Весняна галерея</h1>
        
      </header>

      <main className="container">
        <div className="controls">
          <div className="search-box">
  <input
    type="text"
    placeholder="Введіть запит"
    value={searchInput}
    onChange={(e) => setSearchInput(e.target.value)}
  />
  <button onClick={handleSearch}>Пошук</button>
  <button className="reset-btn" onClick={handleReset}>
    Скинути
  </button>
</div>

          <div className="popular-box">
            <p>Популярні запити:</p>
            <div className="popular-buttons">
              <button onClick={() => handlePopularQuery('spring flowers')}> Весняні квіти</button>
              <button onClick={() => handlePopularQuery('tulips')}> Тюльпани</button>
              <button onClick={() => handlePopularQuery('sakura')}> Сакура</button>
              <button onClick={() => handlePopularQuery('nature')}> Природа</button>
              <button onClick={() => handlePopularQuery('butterfly')}> Метелики</button>
            </div>
          </div>

          <div className="bottom-controls">
            <div className="sort-box">
              <label>Сортування:</label>
              <select
                value={order}
                onChange={(e) => {
                  setPage(1)
                  setOrder(e.target.value)
                }}
              >
                <option value="popular">Популярні</option>
                <option value="latest">Нові</option>
              </select>
            </div>

            <div className="per-page-box">
              <label>Карток на сторінці:</label>
              <div className="per-page-buttons">
                <button
                  className={perPage === 6 ? 'active' : ''}
                  onClick={() => handlePerPageChange(6)}
                >
                  6
                </button>
                <button
                  className={perPage === 12 ? 'active' : ''}
                  onClick={() => handlePerPageChange(12)}
                >
                  12
                </button>
                <button
                  className={perPage === 24 ? 'active' : ''}
                  onClick={() => handlePerPageChange(24)}
                >
                  24
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="info">
          <p>Запит: {searchQuery}</p>
          <p>Знайдено: {totalHits}</p>
          <p>Сторінка: {page}</p>
          <p>На сторінці: {perPage}</p>
        </div>

        {loading && <h2 className="message">Завантаження...</h2>}
        {error && <h2 className="message error">{error}</h2>}

        {!loading && !error && images.length === 0 && (
          <h2 className="message">Нічого не знайдено</h2>
        )}

        {!loading && !error && (
          <div className="gallery">
            {images.map((image) => (
              <div className="card" key={image.id}>
                <img src={image.webformatURL} alt={image.tags} className="card-image" />

                <div className="card-content">
                  <h3>{image.user}</h3>
                  <p className="tags">{image.tags}</p>

                  <div className="stats">
                    <span>❤️ {image.likes}</span>
                    <span>👁 {image.views}</span>
                    <span>⬇ {image.downloads}</span>
                  </div>

                  <a
                    href={`https://pixabay.com/users/${image.user}-${image.user_id}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="author-btn"
                  >
                    Перейти до автора
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="pagination">
            <button onClick={prevPage} disabled={page === 1}>
              Назад
            </button>

            <span>
              {page} / {totalPages}
            </span>

            <button onClick={nextPage} disabled={page === totalPages}>
              Вперед
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

export default App