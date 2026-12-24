import { useState } from 'react';

interface StudentCardProps {
  id: number;
  name: string;
  group: string;
  description: string;
  hobbies: string[];
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

function StudentCard({
  id,
  name,
  group,
  description,
  hobbies,
  isFavorite,
  onToggleFavorite,
}: StudentCardProps) {
  const [showHobbies, setShowHobbies] = useState(true);

  return (
    <article
      className={`student-card ${isFavorite ? 'student-card--favorite' : ''}`}
    >
      <div className="student-card__header">
        <h2 className="student-card__name">{name}</h2>
        {isFavorite && <span className="student-card__badge">★ Обраний</span>}
      </div>

      <p className="student-card__group">{group}</p>
      <p className="student-card__about">{description}</p>

      <div className="student-card__actions">
        <button
          type="button"
          className="student-card__btn"
          onClick={() => setShowHobbies((prev) => !prev)}
        >
          {showHobbies ? 'Приховати захоплення' : 'Показати захоплення'}
        </button>

        <button
          type="button"
          className={`student-card__btn student-card__btn--favorite ${
            isFavorite ? 'is-active' : ''
          }`}
          onClick={() => onToggleFavorite(id)}
        >
          {isFavorite ? 'Прибрати з обраних' : 'Додати до обраних'}
        </button>
      </div>

      {showHobbies && (
        <div className="student-card__hobbies-block">
          <h3 className="student-card__hobbies-title">Захоплення</h3>
          <ul className="student-card__hobbies">
            {hobbies.map((hobby) => (
              <li key={hobby}>{hobby}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export default StudentCard;
