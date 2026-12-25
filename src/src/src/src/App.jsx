import React, { useState } from 'react';

const institutions = [
  {
    id: 1,
    name: 'Уфимский университет науки и технологий',
    short: 'УУНиТ',
    type: 'Вуз',
    description: 'Один из крупнейших университетов Башкортостана. Направления: IT, инженерия, авиация, экономика и другие.',
    address: 'г. Уфа',
    url: 'https://uust.ru'
  },
  {
    id: 2,
    name: 'Башкирский государственный медицинский университет',
    short: 'БГМУ',
    type: 'Вуз',
    description: 'Подготовка специалистов в области медицины, фармации и здравоохранения.',
    address: 'г. Уфа',
    url: 'https://bashgmu.ru'
  },
  {
    id: 3,
    name: 'Уфимский государственный нефтяной технический университет',
    short: 'УГНТУ',
    type: 'Вуз',
    description: 'Нефтегазовое дело, химические технологии, строительство, энергетика и IT.',
    address: 'г. Уфа',
    url: 'https://rusoil.net'
  },
  {
    id: 4,
    name: 'Уфимский колледж радиоэлектроники, телекоммуникаций и безопасности',
    short: 'УКРТБ',
    type: 'Колледж',
    description: 'Техническое образование и подготовка специалистов.',
    address: 'г. Уфа',
    url: 'https://ukrtb.ru'
  },
  {
    id: 5,
    name: 'Уфимский медицинский колледж',
    short: 'УМК',
    type: 'Колледж',
    description: 'Медицинские специальности и практическая подготовка.',
    address: 'г. Уфа',
    url: 'https://ufa-medcollege.ru'
  },
  {
    id: 6,
    name: 'Уфимский колледж статистики, информатики и вычислительной техники',
    short: 'УКСИВТ',
    type: 'Колледж',
    description: 'Информационные технологии, программирование и работа с данными.',
    address: 'г. Уфа',
    url: 'https://uksivt.ru'
  }
];

function App() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Все');
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState('home');
  const [answers, setAnswers] = useState([]);
  const [reviews, setReviews] = useState({});
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState('5');

  const filtered = institutions.filter(item =>
    (filter === 'Все' || item.type === filter) &&
    (item.name.toLowerCase().includes(search.toLowerCase()) ||
     item.short.toLowerCase().includes(search.toLowerCase()))
  );

  function openCatalog() {
    setPage('catalog');
    setSelected(null);
  }

  function openInstitution(item) {
    setSelected(item);
    setPage('detail');
  }

  function addReview() {
    if (!reviewText.trim() || !selected) return;
    setReviews(prev => ({
      ...prev,
      [selected.id]: [
        ...(prev[selected.id] || []),
        { text: reviewText.trim(), rating }
      ]
    }));
    setReviewText('');
  }

  return (
    <div className="app">
      <header className="header">
        <button className="logo" onClick={() => setPage('home')}>
          <span className="logo-mark">П</span>
          Поступи в Уфе
        </button>
        <nav>
          <button onClick={() => setPage('home')}>Главная</button>
          <button onClick={openCatalog}>Каталог</button>
          <button onClick={() => setPage('test')}>Тест</button>
        </nav>
      </header>

      {page === 'home' && (
        <main>
          <section className="hero">
            <div className="hero-content">
              <span className="eyebrow">ТВОЁ БУДУЩЕЕ НАЧИНАЕТСЯ ЗДЕСЬ</span>
              <h1>Найди свой путь<br />к образованию в Уфе</h1>
              <p>Сравни университеты и колледжи, изучи специальности и узнай, какое направление подходит тебе.</p>
              <div className="hero-actions">
                <button className="primary" onClick={() => setPage('test')}>Пройти тест</button>
                <button className="secondary" onClick={openCatalog}>Открыть каталог</button>
              </div>
            </div>
            <div className="hero-note">
              <span>УФА</span>
              <strong>Образование<br />и возможности</strong>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ВЫБИРАЙ ОСОЗНАННО</span>
                <h2>Начни с главного</h2>
              </div>
            </div>
            <div className="feature-grid">
              <article className="feature-card">
                <span className="feature-number">01</span>
                <h3>Каталог учебных заведений</h3>
                <p>Знакомься с вузами и колледжами Уфы.</p>
                <button onClick={openCatalog}>Перейти в каталог →</button>
              </article>
              <article className="feature-card">
                <span className="feature-number">02</span>
                <h3>Профориентационный тест</h3>
                <p>Разберись в своих интересах и предпочтениях.</p>
                <button onClick={() => setPage('test')}>Начать тест →</button>
              </article>
              <article className="feature-card">
                <span className="feature-number">03</span>
                <h3>Отзывы студентов</h3>
                <p>Изучай мнения и делись своим опытом.</p>
                <button onClick={openCatalog}>Посмотреть заведения →</button>
              </article>
            </div>
          </section>
        </main>
      )}

      {page === 'catalog' && (
        <main className="section">
          <span className="eyebrow">УЧЕБНЫЕ ЗАВЕДЕНИЯ</span>
          <h1>Каталог Уфы</h1>
          <p>Выбери учебное заведение и изучи информацию о нём.</p>
          <input
            className="search"
            placeholder="Поиск по названию..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="filters">
            {['Все', 'Вуз', 'Колледж'].map(value => (
              <button
                key={value}
                className={filter === value ? 'filter active' : 'filter'}
                onClick={() => setFilter(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <div className="institution-grid">
            {filtered.map(item => (
              <article className="institution-card" key={item.id}>
                <span className="institution-type">{item.type}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <button className="card-link" onClick={() => openInstitution(item)}>
                  Подробнее →
                </button>
              </article>
            ))}
            {filtered.length === 0 && <p>Ничего не найдено.</p>}
          </div>
        </main>
      )}

      {page === 'detail' && selected && (
        <main className="section detail">
          <button className="back" onClick={openCatalog}>← Назад к каталогу</button>
          <span className="eyebrow">{selected.type.toUpperCase()}</span>
          <h1>{selected.name}</h1>
          <p className="detail-description">{selected.description}</p>
          <div className="detail-panel">
            <h3>Информация</h3>
            <p><strong>Сокращение:</strong> {selected.short}</p>
            <p><strong>Адрес:</strong> {selected.address}</p>
            <p><strong>Официальный сайт:</strong> <a href={selected.url} target="_blank" rel="noreferrer">{selected.url}</a></p>
          </div>
          <div className="detail-panel">
            <h3>Отзывы</h3>
            {(reviews[selected.id] || []).map((review, index) => (
              <div className="review" key={index}>
                <strong>Оценка: {review.rating}/5</strong>
                <p>{review.text}</p>
              </div>
            ))}
            {(reviews[selected.id] || []).length === 0 && <p>Пока отзывов нет. Будь первым!</p>}
            <label>Твоя оценка</label>
            <select value={rating} onChange={e => setRating(e.target.value)}>
              <option value="5">5 — отлично</option>
              <option value="4">4 — хорошо</option>
              <option value="3">3 — нормально</option>
              <option value="2">2 — плохо</option>
              <option value="1">1 — очень плохо</option>
            </select>
            <textarea
              placeholder="Поделись своим мнением..."
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
            />
            <button className="primary" onClick={addReview}>Добавить отзыв</button>
            <small>Пока отзывы видны только в этом сеансе и не публикуются для других посетителей.</small>
          </div>
        </main>
      )}

      {page === 'test' && (
        <main className="section test-section">
          <span className="eyebrow">ТВОИ ИНТЕРЕСЫ</span>
          <h1>Знаешь ли ты, куда хочешь поступить?</h1>
          <p>Небольшой тест поможет начать выбирать направление.</p>
          <div className="detail-panel">
            <h3>Что тебе интереснее всего?</h3>
            {[
              'Технологии и компьютеры',
              'Медицина и помощь людям',
              'Творчество и дизайн',
              'Экономика и управление',
              'Инженерия и техника',
              'Пока не определился'
            ].map(answer => (
              <label className="answer" key={answer}>
                <input
                  type="checkbox"
                  checked={answers.includes(answer)}
                  onChange={() => setAnswers(prev =>
                    prev.includes(answer)
                      ? prev.filter(item => item !== answer)
                      : [...prev, answer]
                  )}
                />
                {answer}
              </label>
            ))}
            <button className="primary" onClick={() => setPage('results')}>Посмотреть результат</button>
          </div>
        </main>
      )}

      {page === 'results' && (
        <main className="section">
          <span className="eyebrow">ТВОЙ СТАРТ</span>
          <h1>Твои интересы</h1>
          <p>Ты отметил(а): {answers.length ? answers.join(', ') : 'пока ничего не выбрано'}.</p>
          <p>Это отправная точка для изучения специальностей, а не окончательный выбор профессии.</p>
          <button className="primary" onClick={openCatalog}>Посмотреть каталог</button>
          <button className="secondary" onClick={() => setPage('test')}>Пройти ещё раз</button>
        </main>
      )}

      <footer className="footer">
        <strong>Поступи в Уфе</strong>
        <span>Помогаем сделать первый шаг к будущему.</span>
        <span>Информация о программах и правилах приёма требует проверки по официальным источникам.</span>
      </footer>
    </div>
  );
}

export default App;
