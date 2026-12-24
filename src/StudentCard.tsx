const studentName = 'Олена Коваль'
const groupName = 'Група ІПЗ-21'

function StudentCard() {
  return (
    <div className="student-card">
      <h2 className="student-card__name">{studentName}</h2>
      <p className="student-card__group">{groupName}</p>
      <p className="student-card__about">
        Студентка другого курсу. Цікавлюся веброзробкою, у вільний час вивчаю
        нові технології та працюю над власними навчальними проєктами.
      </p>
      <h3 className="student-card__hobbies-title">Захоплення</h3>
      <ul className="student-card__hobbies">
        <li>Читання книг</li>
        <li>Подорожування</li>
        <li>Фотографія</li>
        <li>Настільні ігри</li>
      </ul>
    </div>
  )
}

export default StudentCard
