function StudentCard() {
  const studentName = 'Ярослав Рудик'
  const groupName = 'Група ІСОм-26'

  return (
    <div className="student-card">
      <h2 className="student-card__name">{studentName}</h2>
      <p className="student-card__group">{groupName}</p>
      <p className="student-card__about">
        Магістрант ПНПУ ім. В. Г. Короленка, викладач і бібліотекар. Цікавлюся
        візуальним програмуванням, цифровими інструментами та автотехнікою.
      </p>
      <h3 className="student-card__hobbies-title">Захоплення</h3>
      <ul className="student-card__hobbies">
        <li>Інформатика та освітні технології</li>
        <li>Відеомонтаж і анімація</li>
        <li>Автомобільна діагностика та ремонт</li>
        <li>Історія та краєзнавство</li>
      </ul>
    </div>
  )
}

export default StudentCard