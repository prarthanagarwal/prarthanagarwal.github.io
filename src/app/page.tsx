import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import ProjectCard from "@/components/ui/project-card";
import OptimizedImage from "@/components/ui/optimized-image";
import { projects } from "@/lib/projects-data";

export default function Home() {
  return (
    <main className="font-sans max-w-3xl mx-auto">
      <Navbar showHomeLink={false} />

      {/* Banner Image — responsive AVIF with LQIP blur-down */}
      <OptimizedImage
        src="/new-cover-26.avif"
        alt="Prarthan Agarwal seated beneath a red painting of a white cat"
        width={1280}
        height={615}
        variants={[
          { src: "/new-cover-26-480w.avif", width: 480 },
          { src: "/new-cover-26-800w.avif", width: 800 },
        ]}
        responsive
        objectFit="contain"
        containerClassName="rounded-xl"
        priority
        sizes="(max-width: 768px) 100vw, 768px"
      />

      {/* Content */}
      <div className="pt-7">
        {/* Greeting */}
        <h1 className="text-[2.5rem] font-serif tracking-tight text-primary flex items-center gap-2">
          <span className="group cursor-default inline-flex items-center gap-2">
            Hello There
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hello-there-2.webp"
              alt="Hello there"
              width={44}
              height={44}
              loading="lazy"
              decoding="async"
              className="inline-block w-11 h-11 object-contain opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          </span>
        </h1>

        {/* New Intro */}
        <div className="pt-3 space-y-4 text-base leading-relaxed">
          <p>
            I&apos;m Prarthan Agarwal and welcome to my digital hangout :)
          </p>
          <p>
            an aspiring polymath — builder. designer, writer, developer, filmmaker.
            <br />
            still figuring out which hat i like the most.
          </p>
          <p>
            my journey with tech started at 6, on a random sunday, when dad bought me a computer out of sheer fury. been on the internet since then, obsessed with ways of the world. 
            <br />
            I learn stuff to make more jokes, build stuff for the love of the game, and quote pop culture all day cuz its a pirate&apos;s life for me, savvy?
          </p>
          <p>
            <a
              href="https://x.com/prarthandon/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary link-wavy transition-colors duration-200 ease-in-out hover:text-title"
            >
              Twitter
            </a>{" "}
            is my deranged diary,{" "}
            
            pretentious cinephile at{" "}
            <a
              href="https://letterboxd.com/prarthanagarwal/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary link-wavy transition-colors duration-200 ease-in-out hover:text-title"
            >
              Letterboxd
            </a>
            <br />
            <span className="block mt-2">for more in-depth conversations, shoot{" "}
            <span className="inline-flex items-center">
              ✉️{" "}
              <a
                href="mailto:hey.prarthan@gmail.com"
                className="ml-1 text-primary no-underline underline-offset-4 transition-colors duration-200 ease-in-out hover:underline hover:text-title"
              >
                hey.prarthan@gmail.com
              </a>
            </span>
            </span>
          </p>
        </div>

        {/* Divider */}
        <hr className="my-8 h-px border-0 bg-title/20" />

        {/* Actively Building - 2x2 Grid */}
        <section>
          <h2 className="font-medium tracking-tight text-title text-lg">
            Actively Building:
          </h2>
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/*<div className="group">
            <p className="mt-4 w-fit rounded-md border border-body/20 bg-hoverColor/60 px-2 py-1 text-xs text-body transition-colors duration-300 ease-in-out">
              Feel free to explore my{" "}
              <a
                href="https://github.com/prarthanagarwal?tab=repositories"
                rel="noopener noreferrer"
                target="_blank"
                className="font-medium text-body underline underline-offset-2 transition-colors duration-150 ease-in-out md:hover:text-primary md:group-hover:text-primary"
              >
                GitHub
              </a>{" "}
              for more projects. Most of them are open-source.
            </p>
          </div>*/}
        </section>
      </div>

      <Footer />
    </main>
  );
}
