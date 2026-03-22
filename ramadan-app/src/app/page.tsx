import { CATEGORIES, getNightsByCategory } from "@/data/nights";
import { NightCard } from "@/components/night-card";
import { ResumeBar } from "@/components/resume-bar";
import { MisriCalendar } from "@/components/misri-calendar";

export default function HomePage() {
  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-foreground">
          Bohra Prayer Guide
        </h1>
        <p className="mt-1 text-sm text-[#e07800]">
          Husainali Barodawala Curated
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Year-round guided aamals with audio duas and namaaz
        </p>
      </div>

      <ResumeBar />

      <div id="calendar">
        <MisriCalendar />
      </div>

      {CATEGORIES.map((cat) => {
        const items = getNightsByCategory(cat.id);
        if (items.length === 0) return null;
        return (
          <div key={cat.id} className="mt-6">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              <span>{cat.icon}</span>
              {cat.label}
            </h2>
            <div className="grid gap-3">
              {items.map((night) => (
                <NightCard key={night.slug} night={night} />
              ))}
            </div>
          </div>
        );
      })}

      <footer className="mt-10 border-t border-[#b9d9eb] pt-6 text-center text-xs text-muted-foreground">
        <p>May your prayers be accepted. Dua ma yaad karjo.</p>
        <p className="mt-2 text-muted-foreground/50">
          Developed by Husain Attarwala
        </p>
      </footer>
    </div>
  );
}
