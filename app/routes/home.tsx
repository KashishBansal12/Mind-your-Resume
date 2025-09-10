import type { Route } from "./+types/home";
import NavBar from "../components/NavBar";
import { resumes } from "../../constants";
import ResumeCard from "../components/ResumeCard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Mind your Resume" },
    { name: "description", content: "Feedback Assistant to your dream job!" },
  ];
}

export default function Home() {
  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <NavBar />

      <section className="main-Section">
        <div className="page-heading py-16">
          <h1>Mind your Resume (Rate your Applications and Resume.)</h1>
          <h2>Review your submissions and get AI powered feedback.</h2>
        </div>

        {resumes.length > 0 && (
          <div className="resumes-section">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
