import portrait from "@/public/portrait-square.jpg";
import { bluecoreUrl, contact, experience, products, timeline, workStories } from "@/lib/data";
import CopyEmail from "@/components/copy-email";
import ShippedStrip from "@/components/shipped-strip";
import ProjectWall from "@/components/project-wall";
import PlayfulText from "@/components/playful-text";
import Portrait from "@/components/portrait";
import CountUp from "@/components/count-up";
import { KindProvider, KindWord } from "@/components/kind-context";
import { ArrowIcon, GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export default function Home() {
  return (
    <>
      <section className="intro" aria-labelledby="intro-name">
        <KindProvider>
        <div className="intro-inner">
          <div className="intro-head">
            <PlayfulText as="h1" id="intro-name" className="playful-name" text="Ketuman Vishwakarma" sweep="load" />
            <Portrait src={portrait} alt="Ketuman, smiling, in a black jacket and shirt" />
          </div>
          <p className="intro-lead">
            I’m a Forward Deployed Engineer at{" "}
            <a href={bluecoreUrl} target="_blank" rel="noopener noreferrer">
              Bluecore
            </a>
            . I help large retailers get our product live and keep it running. Outside work I make small things of my
            own, and I’m starting on bigger ones.
            {/* Its own line, so the changing count never lands at an awkward break */}
            <span className="intro-kind">
              So far: <KindWord products={products} />
            </span>
          </p>
          <ul className="intro-links">
            <li>
              <CopyEmail email={contact.email} />
            </li>
            <li>
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon />
                GitHub
              </a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={contact.x} target="_blank" rel="noopener noreferrer">
                <XIcon />X
              </a>
            </li>
          </ul>
          <ShippedStrip products={products} timeline={timeline} />
        </div>
        </KindProvider>
      </section>

      <section id="projects" className="section projects" aria-labelledby="projects-title">
        <div className="section-head">
          <PlayfulText id="projects-title" text="Projects" />
          <p className="section-lead">Projects I’ve designed and built.</p>
        </div>
        <ProjectWall products={products} />
      </section>

      <section id="work" className="work" aria-labelledby="work-title">
        <div className="work-inner split">
          <div className="split-main">
          <div className="section-head">
            <PlayfulText id="work-title" text="Work" />
            <p className="section-lead">
              At Bluecore I work directly with enterprise retail brands in the US, EU, UK, Japan and Canada, from scoping
              an integration to supporting it in production.
            </p>
          </div>

          <div className="stories">
            {workStories.map((story) => (
              <p key={story.title} className="story">
                <StoryLine line={story.line} figure={story.figure} />
              </p>
            ))}
          </div>

          </div>

          <div className="experience side">
            <PlayfulText as="h3" className="side-title" text="Experience" />
            <ol className="roles side-list">
              {experience.map((role) => (
                <li key={role.org} className="role">
                  <p className="role-when">{role.period}</p>
                  <div>
                    <h4>
                      {role.role},{" "}
                      {role.url ? (
                        <a href={role.url} target="_blank" rel="noopener noreferrer">
                          {role.org}
                        </a>
                      ) : (
                        role.org
                      )}
                    </h4>
                    <p className="role-note">{role.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="contact-inner split">
          <div className="split-main">
            <PlayfulText id="contact-title" text="Say hello" />
            <p className="contact-lead">
              Working on something that has to run inside someone else’s systems, or just finished one of the games?
              Write to me.
            </p>
            <CopyEmail email={contact.email} variant="large" />
          </div>

          {/* The same profiles as in the intro, here as a list with their handles */}
          <div className="side">
            <PlayfulText as="h3" className="side-title" text="Find me elsewhere" />
            <ul className="elsewhere side-list">
              {[
                { label: "GitHub", handle: "k2maan", href: contact.github, icon: <GitHubIcon /> },
                { label: "LinkedIn", handle: "k2maan", href: contact.linkedin, icon: <LinkedInIcon /> },
                { label: "X", handle: "@k2maandotdev", href: contact.x, icon: <XIcon /> },
              ].map((site) => (
                <li key={site.label}>
                  <a href={site.href} target="_blank" rel="noopener noreferrer">
                    {site.icon}
                    <span className="elsewhere-name">{site.label}</span>
                    <span className="elsewhere-handle">{site.handle}</span>
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="colophon">Set in Funnel Display and Funnel Sans. Built with Next.js, hosted on Vercel.</p>
        </div>
      </section>
    </>
  );
}

// A story's line: **lead-in** in bold, and {figure} as the lavender number that counts up
function StoryLine({ line, figure }: { line: string; figure: string }) {
  return (
    <>
      {line.split(/(\*\*[^*]+\*\*|\{figure\})/).map((part, i) => {
        if (part === "{figure}")
          return (
            <strong key={i} className="story-figure">
              <CountUp value={figure} />
            </strong>
          );
        if (part.startsWith("**")) return <strong key={i} className="story-lead">{part.slice(2, -2)}</strong>;
        return part;
      })}
    </>
  );
}

