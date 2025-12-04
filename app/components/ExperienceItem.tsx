interface Props {
  years: string;
  role: string;
  location: string;
}
export default function ExperienceItem({ years, role, location }: Props) {
  return (
    <div className="flex gap-6 py-4">
      <p className="text-sm w-24" style={{ color: "var(--muted)" }}>
        {years}
      </p>
      <div>
        <p className="font-medium">{role}</p>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          {location}
        </p>
      </div>
    </div>
  );
}
