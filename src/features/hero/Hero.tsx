import { Download } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../../components/icons'
import { CtaButton } from '../../components/CtaButton'
import { siteConfig } from '../../lib/site'

export function Hero() {
  const { github, linkedin } = siteConfig.social
  const hasSocialLinks = Boolean(github ?? linkedin)

  return (
    <section className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-12 px-6 py-20 md:flex-row md:justify-between md:py-32">
      <div className="animate-fade-in-up flex max-w-xl flex-col items-center gap-5 text-center md:items-start md:text-left">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          {siteConfig.role}
        </p>

        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {siteConfig.name}
        </h1>

        <p className="text-lg text-muted">{siteConfig.description}</p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 md:justify-start">
          <CtaButton href="#proyectos">Ver proyectos</CtaButton>
          <CtaButton
            href={`${import.meta.env.BASE_URL}${siteConfig.cv}`}
            download
            variant="secondary"
          >
            <Download size={16} />
            Descargar CV
          </CtaButton>
        </div>

        {hasSocialLinks && (
          <div className="mt-1 flex items-center gap-4">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-muted transition-colors hover:text-foreground"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-muted transition-colors hover:text-foreground"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="animate-fade-in-up relative shrink-0">
        <div className="absolute inset-6 -z-10 rounded-full bg-accent/20 blur-3xl" />
        {/* public/me.png es un círculo con la cabeza que sobresale arriba y
            esquinas 100% transparentes: se muestra sin marco. */}
        <img
          src={`${import.meta.env.BASE_URL}me.png`}
          alt={siteConfig.name}
          width={256}
          height={256}
          className="h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64"
        />
      </div>
    </section>
  )
}
