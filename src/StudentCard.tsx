interface StudentCardProps {
  name: string;
  group: string;
  description: string;
  hobbies: string[];
}

function StudentCard({ name, group, description, hobbies }: StudentCardProps) {
  return (
    <article className="student-card">
      <h2 className="student-card__name">{name}</h2>
      <p className="student-card__group">{group}</p>
      <p className="student-card__about">{description}</p>
      <h3 className="student-card__hobbies-title">Захоплення</h3>
      <ul className="student-card__hobbies">
        {hobbies.map((hobby) => (
          <li key={hobby}>{hobby}</li>
        ))}
      </ul>
    </article>
  );
}

export default StudentCard;