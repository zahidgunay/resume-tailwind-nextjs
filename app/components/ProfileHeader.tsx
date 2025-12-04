import Image from "next/image";
import about from "@/app/data/about.json";
export default function ProfileHeader() {
  return (
    <div className="flex items-center gap-4">
      <span suppressHydrationWarning>
        <Image
          src="/pp.png"
          alt="profile picture"
          width={120}
          height={120}
          className="rounded-full"
        />
      </span>
      <div>
        <h1 className="text-xl font-bold font-title">{about[0].fullname}</h1>
        <p className="text-sm font-body" style={{ color: "var(--muted)" }}>
          {about[0].role}
        </p>
      </div>
    </div>
  );
}
