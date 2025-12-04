import { useEffect, useState } from 'react';
import SectionHeader from '../components/SectionHeader.jsx';
import SkillCard from '../components/SkillCard.jsx';
import { fetchSkills } from '../config/api.js';

const SkillsPage = () => {
  const [skills, setSkills] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSkills()
      .then(setSkills)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <SectionHeader
        eyebrow="Skills"
        title="Stack técnico y habilidades blandas"
        subtitle="Tecnologías que uso día a día para entregar productos listos para producción."
      />

      {error && <p className="text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <SkillCard key={skill.id} name={skill.name} type={skill.type} level={skill.level} />
        ))}
      </div>
    </div>
  );
};

export default SkillsPage;
