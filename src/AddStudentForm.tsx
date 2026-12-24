import { useState, type FormEvent } from 'react';

export interface NewStudentInput {
  name: string;
  group: string;
  description: string;
  hobbies: string[];
}

interface AddStudentFormProps {
  onAddStudent: (student: NewStudentInput) => void;
}

function AddStudentForm({ onAddStudent }: AddStudentFormProps) {
  const [name, setName] = useState('');
  const [group, setGroup] = useState('ІСОм-26');
  const [description, setDescription] = useState('');
  const [hobbiesText, setHobbiesText] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedGroup = group.trim();
    const trimmedDescription = description.trim();
    const hobbies = hobbiesText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    if (!trimmedName) {
      setErrorMessage('Вкажіть ім’я та прізвище студента.');
      setSuccessMessage('');
      return;
    }

    if (!trimmedGroup) {
      setErrorMessage('Вкажіть навчальну групу.');
      setSuccessMessage('');
      return;
    }

    if (!trimmedDescription) {
      setErrorMessage('Додайте короткий опис студента.');
      setSuccessMessage('');
      return;
    }

    if (hobbies.length === 0) {
      setErrorMessage('Вкажіть хоча б одне захоплення (через кому).');
      setSuccessMessage('');
      return;
    }

    onAddStudent({
      name: trimmedName,
      group: trimmedGroup,
      description: trimmedDescription,
      hobbies,
    });

    setName('');
    setDescription('');
    setHobbiesText('');
    setErrorMessage('');
    setSuccessMessage(`Студента «${trimmedName}» додано до довідника.`);
  };

  return (
    <form className="add-student-form" onSubmit={handleSubmit} noValidate>
      <h2 className="add-student-form__title">Додати нового студента</h2>

      <div className="add-student-form__grid">
        <label className="add-student-form__field">
          <span>Ім’я та прізвище *</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Наприклад: Марія Шевченко"
          />
        </label>

        <label className="add-student-form__field">
          <span>Група *</span>
          <input
            type="text"
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            placeholder="Наприклад: ІСОм-26"
          />
        </label>
      </div>

      <label className="add-student-form__field">
        <span>Короткий опис *</span>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Коротко про навчання, інтереси або проєкти..."
        />
      </label>

      <label className="add-student-form__field">
        <span>Захоплення (через кому) *</span>
        <input
          type="text"
          value={hobbiesText}
          onChange={(e) => setHobbiesText(e.target.value)}
          placeholder="Наприклад: React, Шахи, Подорожі"
        />
      </label>

      {errorMessage && <p className="form-message form-message--error">{errorMessage}</p>}
      {successMessage && (
        <p className="form-message form-message--success">{successMessage}</p>
      )}

      <button type="submit" className="add-student-form__submit">
        Додати студента
      </button>
    </form>
  );
}

export default AddStudentForm;
