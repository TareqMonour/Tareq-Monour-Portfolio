import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { CopyEmail } from "@/components/CopyEmail";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ResearchEcosystem } from "@/components/ResearchEcosystem";
import { ResearchExplorer } from "@/components/ResearchExplorer";
import { Journey } from "@/components/Journey";
import { portfolioIcons } from "@/components/PortfolioIcons";
import { ProfileLinks } from "@/components/ProfileLinks";
import { ProjectCard } from "@/components/ProjectCard";
import { SiGithub } from "react-icons/si";
import {
  academicFoundation,
  cvDownloads,
  currentRoles,
  focusAreas,
  honors,
  profile,
  projects,
  research,
  serviceItems,
  skillGroups,
  stats,
} from "@/data/portfolio";

function CvDownloadLinks() {
  return Object.values(cvDownloads).map(({ label, href }) => (
    <a key={href} href={href} download className="button button-ghost">
      {label} <Download size={17} aria-hidden="true" />
    </a>
  ));
}

export default function HomePage() {
  const familyNameStart = profile.name.lastIndexOf(" ") + 1;
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section id="home" className="hero-section">
          <div className="hero-ambient" aria-hidden="true">
            <div className="hero-ambient-haze" />
            <svg className="hero-ambient-lines" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice">
              <path
                className="hero-contour hero-contour-teal"
                d="M-80 510 C220 430 430 570 760 470 C1060 380 1240 240 1520 270"
              />
              <path
                className="hero-contour hero-contour-blue"
                d="M-60 290 C280 210 520 355 830 250 C1100 160 1270 85 1510 135"
              />
              <path
                className="hero-contour hero-contour-soft"
                d="M120 690 C410 585 690 645 990 520 C1210 430 1350 385 1530 410"
              />
            </svg>
          </div>
          <div className="site-shell hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker"><span aria-hidden="true" /> AI Research · Computational Biology · Data Systems</p>
              <h1>{profile.name.slice(0, familyNameStart)}<span>{profile.name.slice(familyNameStart)}</span></h1>
              <p className="hero-role">{profile.role}</p>
              <p className="hero-tagline">{profile.tagline}</p>
              <div className="hero-actions">
                <a href="#research" className="button button-primary">Explore Research <ArrowRight size={18} aria-hidden="true" /></a>
                <div className="hero-cv-actions"><CvDownloadLinks /></div>
              </div>
              <ProfileLinks className="hero-socials" />
            </div>

            <figure className="portrait-wrap">
              <div className="portrait-frame">
                <Image
                  src={profile.portrait.src}
                  alt={`Professional portrait of ${profile.name}`}
                  fill
                  sizes="(max-width: 460px) calc(100vw - 56px), (max-width: 760px) 396px, (max-width: 950px) 36vw, 424px"
                  priority
                  className="portrait-image"
                />
              </div>
              <figcaption className="portrait-caption">
                <span className="portrait-badge"><span className="availability-dot" aria-hidden="true" /> Open to research collaboration</span>
                <span className="portrait-badge"><MapPin size={15} aria-hidden="true" /> {profile.location}</span>
              </figcaption>
            </figure>
          </div>

          <Reveal className="site-shell hero-metrics" group immediateDelay={0.36}>
            <ul className="hero-stats" aria-label="Academic and professional highlights">
              {stats.map(({ value, label, detail, icon, tone }) => {
                const Icon = portfolioIcons[icon];
                return (
                  <li key={label} className="stat-item" data-tone={tone}>
                    <div className="stat-top"><span className="card-icon"><Icon size={20} aria-hidden="true" /></span><strong>{value}</strong></div>
                    <p>{label}</p>
                    <small>{detail}</small>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </section>

        <section id="about" className="section-pad">
          <div className="site-shell about-grid">
            <Reveal>
              <SectionHeading
                eyebrow="About"
                title="Research Grounded in Real Systems"
                text={profile.intro}
                layout="split"
              />
              <ul className="about-foundation">
                <li><portfolioIcons.education size={19} aria-hidden="true" /><span><strong>{academicFoundation.degree}</strong><small>{academicFoundation.distinction}</small></span></li>
                <li><portfolioIcons.industry size={19} aria-hidden="true" /><span><strong>{academicFoundation.practice}</strong><small>Academic and production systems</small></span></li>
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="role-stack">
              <h3 className="role-heading">Currently</h3>
              {currentRoles.map((role) => {
                const Icon = portfolioIcons[role.icon];
                return (
                  <a className="role-card" key={role.title} href={`#${role.id}`}>
                    <span className="card-icon"><Icon size={20} aria-hidden="true" /></span>
                    <div>
                      <h4>{role.title}</h4>
                      <p>{role.org}</p>
                      <p className="role-note">{role.note}</p>
                      <small className="role-period">{role.period}</small>
                    </div>
                    <ArrowUpRight className="role-arrow" size={17} aria-hidden="true" />
                  </a>
                );
              })}
            </Reveal>
          </div>
        </section>

        <section id="focus" className="section-pad section-tinted">
          <div className="site-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Core Domains"
                title="Research Focus Pillars"
                text="Six areas connect my work in scientific computing, applied AI, and software engineering."
              />
            </Reveal>
            <div className="focus-grid">
              {focusAreas.map((area, index) => {
                const Icon = portfolioIcons[area.icon];
                return (
                  <Reveal key={area.title} delay={(index % 3) * 0.075}>
                    <article className="focus-card">
                      <span className="card-icon"><Icon size={23} aria-hidden="true" /></span>
                      <h3>{area.title}</h3>
                      <p>{area.text}</p>
                      <ul className="tag-row">{area.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-pad">
          <div className="site-shell ecosystem-grid">
            <Reveal>
              <SectionHeading
                eyebrow="Research Ecosystem"
                title="One Connected Research Identity"
                text="Agentic reasoning and interpretable models connect my work on biological data, medical images, and network security."
                layout="split"
              />
              <a href="#research" className="text-link">Browse current research <ArrowRight size={16} /></a>
            </Reveal>
            <Reveal className="ecosystem-reveal" group><ResearchEcosystem /></Reveal>
          </div>
        </section>

        <section id="research" className="section-pad section-tinted scholarly-section">
          <div className="site-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Scholarly Work"
                title="Research & Manuscripts"
                text="Search and filter my active research across bioinformatics, medical AI, agentic systems, and cybersecurity."
              />
            </Reveal>
            <Reveal delay={0.06} className="section-content"><ResearchExplorer works={research} /></Reveal>
          </div>
        </section>

        <section id="projects" className="section-pad">
          <div className="site-shell">
            <Reveal>
              <div className="section-head-row">
                <SectionHeading
                  eyebrow="Engineering"
                  title="Selected Systems & Software Projects"
                  text="Products and prototypes spanning agentic AI, full-stack systems, research infrastructure, and edge intelligence."
                />
                <a href={profile.github} target="_blank" rel="noreferrer" className="text-link"><SiGithub size={17} aria-hidden="true" /> GitHub profile <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </Reveal>
            <div className="project-grid">
              {projects.map((project, index) => (
                <Reveal key={project.id} delay={(index % 3) * 0.07}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="journey" className="section-pad section-tinted">
          <div className="site-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Career Track"
                title="Academic & Professional Journey"
                text="Research appointments, teaching, and healthcare systems work, alongside my formal education."
              />
            </Reveal>
            <div className="section-content"><Journey /></div>
          </div>
        </section>

        <section id="service" className="section-pad">
          <div className="site-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Teaching & Service"
                title="Academic Support, Mentoring & Leadership"
                text="Beyond research and engineering, I have supported students through teaching assistance, assessment, technical feedback, and community leadership."
              />
            </Reveal>
            <div className="service-list">
              {serviceItems.map((item, index) => {
                const Icon = portfolioIcons[item.icon];
                return (
                  <Reveal key={item.title} delay={index * 0.075} className={item.icon === "teaching" ? "service-teaching" : undefined}>
                    <article className="service-card">
                      <div className="service-intro">
                        <div className="service-topline"><span className="card-icon"><Icon size={20} aria-hidden="true" /></span><span>{item.category}</span></div>
                        <h3>{item.title}</h3>
                        <p className="service-org">{item.org}</p>
                        <p className="service-period">{item.period}</p>
                        <p className="service-summary">{item.text}</p>
                      </div>
                      {item.icon === "teaching" ? (
                        <div className="teaching-details">
                          <h4 className="service-detail-title">Courses Supported</h4>
                          <ul className="course-list">
                            {item.courses.map(({ title, icon }) => {
                              const CourseIcon = portfolioIcons[icon];
                              return <li key={title}><CourseIcon size={15} aria-hidden="true" /><span>{title}</span></li>;
                            })}
                          </ul>
                          <h4 className="service-detail-title">Focus</h4>
                          <ul className="service-focus">{item.focus.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                        </div>
                      ) : (
                        <ul className="service-notes">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad">
          <div className="site-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Technical Toolkit"
                title="Skills Across Research & Engineering"
                text="A practical stack built around research computing, AI development, bioinformatics, and production software systems."
              />
            </Reveal>
            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = portfolioIcons[group.icon];
                return (
                  <Reveal key={group.title} delay={(index % 3) * 0.07}>
                    <article className="skill-card">
                      <div className="skill-heading"><span className="card-icon"><Icon size={20} aria-hidden="true" /></span><h3>{group.title}</h3></div>
                    <ul className="tag-row">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="honors" className="section-pad section-tinted">
          <div className="site-shell">
            <Reveal>
              <SectionHeading
                eyebrow="Recognition"
                title="Honors, Awards & Leadership"
                text="Academic consistency, project recognition, and service beyond coursework."
              />
            </Reveal>
            <div className="honors-grid">
              {honors.map((item, index) => {
                const Icon = portfolioIcons[item.icon];
                return (
                  <Reveal key={item.title} delay={(index % 3) * 0.075}>
                    <article className="honor-card" data-featured={"featured" in item ? "" : undefined}>
                      <span className="card-icon honor-icon"><Icon size={20} aria-hidden="true" /></span>
                      <div><h3>{item.title}</h3><p>{item.meta}</p></div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad contact-section">
          <div className="site-shell contact-grid">
            <Reveal className="contact-profiles">
              <SectionHeading
                eyebrow="Contact"
                title="Let’s Connect"
                text="I’m open to research collaborations, academic opportunities, and roles in AI, data, and software engineering."
                layout="split"
              />
              <dl className="contact-details">
                {Object.values(profile.emails).map(({ label, address, href }) => (
                  <div className="contact-detail" key={address}>
                    <dt><Mail size={17} aria-hidden="true" /> {label}</dt>
                    <dd className="contact-email">
                      <a href={href}>{address}</a>
                      <CopyEmail email={address} label={label} />
                    </dd>
                  </div>
                ))}
                <div className="contact-detail">
                  <dt><MapPin size={17} aria-hidden="true" /> Location</dt>
                  <dd>{profile.location}</dd>
                </div>
              </dl>
              <ProfileLinks className="contact-links" variant="contact" />
            </Reveal>
            <Reveal delay={0.06} className="contact-panel">
              <h3>Research, engineering, or collaboration? Let’s connect.</h3>
              <p>Choose the profile most relevant to your review, or reach out directly.</p>
              <div className="contact-actions">
                <a href={profile.emails.personal.href} className="button button-primary">Get in touch <ArrowRight size={17} aria-hidden="true" /></a>
                <CvDownloadLinks />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-shell footer-inner">
          <small>© 2026 {profile.name}</small>
          <nav aria-label="Professional profiles">
            <ProfileLinks className="footer-links" variant="footer" />
          </nav>
          <div className="footer-utilities">
            <small>Built for research, engineering &amp; collaboration.</small>
            <a className="footer-top-link" href="#main-content">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
