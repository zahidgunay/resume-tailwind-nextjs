interface Props {
  platform: string;
  username: string;
  link: string;
}
export default function ExperienceItem({ platform, username, link }: Props) {
  return (
    <div className="flex gap-6 py-4">
      <p className="text-sm w-24" style={{ color: "var(--muted)" }}>
        {platform}
      </p>
      <div>
        <a href={link} className="font-medium">
          {username}↗
        </a>
      </div>
    </div>
  );
}
