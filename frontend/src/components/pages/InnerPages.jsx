import { FileText, Landmark, UsersRound, CalendarDays, GraduationCap, Camera, Gem, Briefcase } from "lucide-react";
import { useLang } from "../site/lang";
import { Reveal } from "../site/Reveal";
import { About } from "../site/About";
import { Creations } from "../site/Creations";
import { Designers } from "../site/Designers";
import { Partners } from "../site/Partners";
import { News } from "../site/News";
import { Contact } from "../site/Contact";
import { PageShell } from "./PageShell";
import { InterestForm } from "./InterestForm";
import { PAGES } from "../../pagesContent";

const usePage = (key) => PAGES[useLang().lang][key];
const IMG = (n) => `/media/v2/${n}.jpg`;

export const AboutPage = () => {
  const p = usePage("about");
  return <PageShell id="about" img={IMG("about")} {...p}><About /><Creations /><Designers /><Partners /></PageShell>;
};

export const MediaPage = () => {
  const p = usePage("media");
  return <PageShell id="media" img={IMG("media")} {...p}><News /></PageShell>;
};

export const ContactPage = () => {
  const p = usePage("contact");
  return <PageShell id="contact" img={IMG("contact")} {...p}><Contact /></PageShell>;
};

const DocList = ({ id, title, items, soon }) => (
  <div id={id}>
    <h2 className="font-display text-3xl text-[#35204F] lg:text-4xl">{title}</h2>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((d, i) => (
        <Reveal key={d} delay={0.05 * i}>
          <div data-testid={`${id}-item-${i}`} className="group flex items-center gap-4 border border-[#35204F]/15 bg-white p-6 transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[#C9A34A]">
            <FileText className="h-6 w-6 shrink-0 text-[#C9A34A]" />
            <div><p className="text-[#211037]">{d}</p><p className="mt-1 text-xs text-[#35204F]">{soon}</p></div>
          </div>
        </Reveal>
      ))}
    </div>
  </div>
);

const Panel = ({ id, icon: Icon, title, body }) => (
  <Reveal>
    <div id={id} className="h-full border-s-2 border-[#C9A34A] bg-white p-8 lg:p-10">
      <Icon className="h-8 w-8 text-[#35204F]" />
      <h2 className="mt-5 font-display text-2xl text-[#35204F] lg:text-3xl">{title}</h2>
      <p className="mt-4 leading-loose text-[#35204F]">{body}</p>
    </div>
  </Reveal>
);

export const GovernancePage = () => {
  const p = usePage("governance");
  return (
    <PageShell id="governance" img={IMG("gov")} {...p}>
      <section className="bg-[#F5F0E9] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-6 lg:px-12">
          <div className="grid gap-6 md:grid-cols-2">
            <Panel id="board" icon={Landmark} title={p.boardTitle} body={p.boardBody} />
            <Panel id="assembly" icon={UsersRound} title={p.assemblyTitle} body={p.assemblyBody} />
          </div>
          <DocList id="policies" title={p.docsTitle} items={p.docs} soon={p.soon} />
          <DocList id="reports" title={p.reportsTitle} items={p.reports} soon={p.soon} />
        </div>
      </section>
    </PageShell>
  );
};

const AREA_ICONS = [CalendarDays, GraduationCap, Camera, Gem];

export const VolunteerPage = () => {
  const p = usePage("volunteer");
  return (
    <PageShell id="volunteer" img={IMG("vol")} {...p}>
      <section id="opportunities" className="bg-[#F5F0E9] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <h2 className="font-display text-3xl text-[#35204F] lg:text-5xl">{p.areasTitle}</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {p.areas.map(([t, d], i) => {
              const Icon = AREA_ICONS[i];
              return (
                <Reveal key={t} delay={0.08 * i}>
                  <div data-testid={`volunteer-area-${i}`} className="h-full bg-white p-8 transition-transform duration-500 hover:-translate-y-1">
                    <Icon className="h-8 w-8 text-[#C9A34A]" />
                    <h3 className="mt-5 text-xl text-[#211037]">{t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#35204F]">{d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <InterestForm kind="volunteer" title={p.formTitle} subject={p.subject} />
    </PageShell>
  );
};

export const JobsPage = () => {
  const p = usePage("jobs");
  return (
    <PageShell id="jobs" img={IMG("jobs")} {...p}>
      <section className="bg-[#F5F0E9] py-16 lg:py-20">
        <div className="mx-auto flex max-w-[1100px] items-center gap-5 px-6 lg:px-12">
          <Briefcase className="h-10 w-10 shrink-0 text-[#C9A34A]" />
          <p data-testid="jobs-none" className="text-lg leading-relaxed text-[#35204F]">{p.none}</p>
        </div>
      </section>
      <InterestForm kind="jobs" title={p.formTitle} subject={p.subject} />
    </PageShell>
  );
};
