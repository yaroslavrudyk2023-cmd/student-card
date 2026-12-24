import { useEffect, useState } from 'react';
import AddStudentForm, { type NewStudentInput } from './AddStudentForm';
import StudentCard from './StudentCard';
import './App.css';

interface Student {
  id: number;
  name: string;
  group: string;
  description: string;
  hobbies: string[];
}

const FAVORITES_STORAGE_KEY = 'student-card:favorite-ids';
const STUDENTS_STORAGE_KEY = 'student-card:students';

const defaultStudents: Student[] = [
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

function isValidStudent(item: unknown): item is Student {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'number' &&
    Number.isFinite(candidate.id) &&
    typeof candidate.name === 'string' &&
    typeof candidate.group === 'string' &&
    typeof candidate.description === 'string' &&
    Array.isArray(candidate.hobbies) &&
    candidate.hobbies.every((hobby) => typeof hobby === 'string')
  );
}

function loadStudents(): Student[] {
  try {
    const raw = window.localStorage.getItem(STUDENTS_STORAGE_KEY);
    if (!raw) return defaultStudents;

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaultStudents;

    const validStudents = parsed.filter(isValidStudent);
    return validStudents.length > 0 ? validStudents : defaultStudents;
  } catch {
    return defaultStudents;
  }
}

function loadFavoriteIds(): number[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is number => typeof item === 'number' && Number.isFinite(item)
    );
  } catch {
    return [];
  }
}

function App() {
  const [students, setStudents] = useState<Student[]>(loadStudents);
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<number[]>(loadFavoriteIds);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ігноруємо помилки запису в localStorage
    }
  }, [students]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favoriteIds)
      );
    } catch {
      // Ігноруємо помилки запису в localStorage
    }
  }, [favoriteIds]);

  const handleAddStudent = (newStudent: NewStudentInput) => {
    const nextId =
      students.reduce((maxId, student) => Math.max(maxId, student.id), 0) + 1;

    const createdStudent: Student = {
      id: nextId,
      ...newStudent,
    };

    setStudents((prev) => [createdStudent, ...prev]);
  };

  const toggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearFavorites = () => {
    setFavoriteIds([]);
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
        <h1 className="students-section__title">Довідник студентів</h1>

        <AddStudentForm onAddStudent={handleAddStudent} />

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
              {favoriteIds.length > 0 && (
                <button
                  type="button"
                  className="filter-btn filter-btn--clear"
                  onClick={clearFavorites}
                >
                  Очистити обраних
                </button>
              )}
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
