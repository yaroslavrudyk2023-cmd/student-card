import { useState } from 'react';
import StudentCard from './StudentCard';
import './App.css';

interface Student {
  id: number;
  name: string;
  group: string;
  description: string;
  hobbies: string[];
}

const students: Student[] = [
  {
    id: 1,
    name: 'Ярослав Рудик',
    group: 'ІСОм-26',
    description:
      'Магістрант ПНПУ ім. В. Г. Короленка, викладач і бібліотекар. Цікавлюся візуальним програмуванням, цифровими інструментами та автотехнікою.',
    hobbies: [
      'Інформатика та освітні технології',
      'Відеомонтаж і анімація',
      'Автомобільна діагностика',
    ],
  },
  {
    id: 2,
    name: 'Олена Коваль',
    group: 'ІСОм-26',
    description:
      'Навчаюся розробляти сучасні вебсайт-інтерфейси та адаптивні макети. Цікавлюся типографікою, доступністю й освітнім дизайном.',
    hobbies: ['Вебдизайн', 'Читання', 'Фотографія'],
  },
  {
    id: 3,
    name: 'Андрій Мельник',
    group: 'ІСОм-26',
    description:
      'Досліджую алгоритмічне мислення та методику викладання програмування у школі. Люблю створювати навчальні інтерактивні вправи.',
    hobbies: ['Алгоритми', 'Настільні ігри', 'Краєзнавство'],
  },
];

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const toggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(normalizedQuery);
    const matchesFavorite = !onlyFavorites || favoriteIds.includes(student.id);
    return matchesSearch && matchesFavorite;
  });

  return (
    <main className="page">
      <section className="students-section">
        <h1 className="students-section__title">Студенти нашої групи</h1>

        <div className="search-panel">
          <div className="search-panel__controls">
            <input
              type="text"
              className="search-panel__input"
              placeholder="Пошук за ім’ям або прізвищем..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Пошук студентів за ім’ям або прізвищем"
            />

            {searchQuery && (
              <button
                type="button"
                className="search-panel__clear"
                onClick={() => setSearchQuery('')}
              >
                Очистити
              </button>
            )}
          </div>

          <div className="filter-bar">
            <div className="filter-bar__tabs">
              <button
                type="button"
                className={`filter-btn ${!onlyFavorites ? 'is-active' : ''}`}
                onClick={() => setOnlyFavorites(false)}
              >
                Усі студенти ({students.length})
              </button>
              <button
                type="button"
                className={`filter-btn ${onlyFavorites ? 'is-active' : ''}`}
                onClick={() => setOnlyFavorites(true)}
              >
                Лише обрані ({favoriteIds.length})
              </button>
            </div>

            <p className="search-panel__count">
              Обрано: {favoriteIds.length} | Показано: {filteredStudents.length}
            </p>
          </div>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="students-list">
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                id={student.id}
                name={student.name}
                group={student.group}
                description={student.description}
                hobbies={student.hobbies}
                isFavorite={favoriteIds.includes(student.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <p className="students-empty">
            {onlyFavorites
              ? 'Обраних студентів за таким запитом не знайдено'
              : 'Студентів не знайдено'}
          </p>
        )}
      </section>
    </main>
  );
}

export default App;
