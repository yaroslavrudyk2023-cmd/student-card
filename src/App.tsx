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

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(normalizedQuery)
  );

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

          <p className="search-panel__count">
            Знайдено студентів: {filteredStudents.length}
          </p>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="students-list">
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                group={student.group}
                description={student.description}
                hobbies={student.hobbies}
              />
            ))}
          </div>
        ) : (
          <p className="students-empty">Студентів не знайдено</p>
        )}
      </section>
    </main>
  );
}

export default App;
