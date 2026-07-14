import { useState } from "react";

function Skills() {
  const skills = [
    "React",
    "JavaScript",
    "Node JS",
    "MongoDB",
    "Express",
    "Git",
    "HTML",
    "CSS"
  ];

  const [showAll, setShowAll] = useState(false);

  const displayedSkills = showAll
    ? skills
    : skills.slice(0, 4);

  return (
    <div>
      <h3>Skills</h3>

      <ul>
        {displayedSkills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      <button onClick={() => setShowAll(!showAll)}>
        {showAll ? "Show Less" : "Show More"}
      </button>
    </div>
  );
}

export default Skills;