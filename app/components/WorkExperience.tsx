import ExperienceItem from "./ExperienceItem";
import experiences from "@/app/data/experience.json";

export default function WorkExperience() {
  return (
    <section className="mt-12">
      <h2 className="text-base font-title  mb-4">Work Experience</h2>
      {experiences.map((exp, index) => {
        return (
          <ExperienceItem
            key={index}
            years={exp.year}
            role={exp.role}
            location={exp.location}
          />
        );
      })}
    </section>
  );
}
