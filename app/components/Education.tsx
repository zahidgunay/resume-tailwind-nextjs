import ExperienceItem from "./ExperienceItem";
import educations from "@/app/data/education.json";

export default function Education() {
  return (
    <section className="mt-12">
      <h2 className="text-base font-title  mb-4">Education</h2>
      {educations.map((edu, index) => {
        return (
          <ExperienceItem
            key={index}
            years={edu.year}
            role={edu.role}
            location={edu.location}
          />
        );
      })}
    </section>
  );
}
