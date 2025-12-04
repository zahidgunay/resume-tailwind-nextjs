import ProfileHeader from "./components/ProfileHeader";
import About from "./components/About";
import WorkExperience from "./components/WorkExperience";
import Education from "./components/Education";
import Contacts from "./components/Contacts";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto py-20 px-6">
      <ProfileHeader />
      <About />
      <WorkExperience />
      <Education />
      <Contacts />
    </main>
  );
}
