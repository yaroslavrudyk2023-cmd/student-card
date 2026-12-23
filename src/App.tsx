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
  return (
    <main className="page">
      <section className="students-section">
        <h1 className="students-section__title">Студенти нашої групи</h1>
        <div className="students-list">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              group={student.group}
              description={student.description}
              hobbies={student.hobbies}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;