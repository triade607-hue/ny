import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Lock,
  Fingerprint,
  Cloud,
  Users,
  Globe,
  Award,
  Building2,
} from "lucide-react";

export default function Home() {
  return (
    <>
      <HeroSection />
      <LogosSection />
      <StatsSection />
      <ServicesSection />
      <DifferenceSection />
      <CTASection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-theme-gradient-hero">
      {/* Gradient orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full blur-[120px] pointer-events-none bg-accent/5" />

      <div className="container relative z-10">
        <div className="max-w-4xl py-20">
          {/* Badge */}
          <div className="mb-8">
            <span className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-theme-subtle text-sm text-theme-secondary">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Cabinet de conseil indépendant
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-theme-primary leading-tight tracking-tight mb-8">
            We make
            <br />
            <span className="text-accent">security</span> work.
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-theme-secondary max-w-2xl mb-12 leading-relaxed">
            Nous accompagnons les organisations africaines dans la gouvernance
            des risques, la conformité et le déploiement d&apos;infrastructures
            de confiance numérique.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Demander un diagnostic
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/pourquoi-ns" className="btn-secondary">
              Découvrir notre approche
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogosSection() {
  const logos = ["KnowBe4", "Sophos", "Microsoft", "ERSUMA", "OHADA"];

  return (
    <section className="py-12 bg-theme-secondary border-y border-theme-subtle">
      <div className="container">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          <span className="text-sm text-theme-muted">Nos partenaires :</span>
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-theme-muted text-sm font-medium hover:text-theme-primary transition-colors"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { value: "50+", label: "Clients accompagnés" },
    { value: "11", label: "Pays couverts" },
    { value: "95%", label: "Satisfaction client" },
    { value: "24/7", label: "Support disponible" },
  ];

  return (
    <section className="py-24 bg-theme-primary">
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-5xl lg:text-6xl font-semibold text-theme-primary mb-3">
                {stat.value}
              </div>
              <div className="text-theme-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: Shield,
      title: "Gouvernance & GRC",
      description: "Pilotage stratégique des risques cyber et métiers.",
      href: "/services/grc",
    },
    {
      icon: Fingerprint,
      title: "Identité Numérique",
      description: "Systèmes d'identité souverains pour l'Afrique.",
      href: "/services/identite",
    },
    {
      icon: Lock,
      title: "Signature Électronique",
      description: "Solutions de signature conformes.",
      href: "/services/signature",
    },
    {
      icon: Cloud,
      title: "Cloud Souverain",
      description: "Hébergement sécurisé et conforme.",
      href: "/services/cloud",
    },
  ];

  return (
    <section className="py-24 bg-theme-secondary">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium uppercase tracking-wider mb-4">
            Nos Services
          </p>
          <h2 className="text-4xl lg:text-5xl font-semibold text-theme-primary">
            Une approche complète
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group block h-full p-8 rounded-xl card-theme"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-theme-primary mb-3 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-theme-secondary leading-relaxed mb-4">
                {service.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-theme-muted group-hover:text-accent transition-colors">
                En savoir plus
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function DifferenceSection() {
  const points = [
    { icon: Building2, title: "Cabinet indépendant", text: "Conseil objectif" },
    {
      icon: Globe,
      title: "Expertise panafricaine",
      text: "Réglementations locales",
    },
    {
      icon: Award,
      title: "Standards internationaux",
      text: "ISO 27001, COBIT, NIST",
    },
    { icon: Users, title: "Approche humaine", text: "L'humain au cœur" },
  ];

  return (
    <section className="py-24 bg-theme-primary">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-accent text-sm font-medium uppercase tracking-wider mb-4">
              Pourquoi nous choisir
            </p>
            <h2 className="text-4xl lg:text-5xl font-semibold text-theme-primary mb-6">
              The Nyquist-Shannon Difference
            </h2>
            <p className="text-theme-secondary text-lg mb-10 leading-relaxed">
              La transformation numérique ne réussit qu&apos;avec une
              gouvernance claire, une maîtrise des risques et une confiance
              établie.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {points.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-theme-tertiary flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="text-theme-primary font-medium mb-1">
                      {item.title}
                    </h4>
                    <p className="text-theme-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link href="/pourquoi-ns" className="btn-secondary">
                En savoir plus
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-theme-secondary border border-theme-subtle flex items-center justify-center shadow-theme">
              <div className="text-center">
                <div className="w-28 h-28 mx-auto bg-accent rounded-2xl flex items-center justify-center mb-6 glow-accent">
                  <span className="text-white font-bold text-5xl">NS</span>
                </div>
                <p className="text-theme-primary text-2xl font-semibold mb-2">
                  Nyquist-Shannon
                </p>
                <p className="text-theme-muted">
                  Gouvernance • Risques • Confiance
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-theme-secondary">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl bg-theme-gradient-cta p-12 lg:p-20 text-center">
          <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-6">
            Engageons ensemble la confiance numérique
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Vous portez un projet en GRC, identité numérique ou souveraineté ?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-white text-neutral-900 font-medium px-8 py-4 rounded-md hover:bg-neutral-100 transition-colors"
            >
              Demander un diagnostic
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact?call=true"
              className="inline-flex items-center gap-3 bg-white/10 text-white border border-white/20 font-medium px-8 py-4 rounded-md hover:bg-white/20 transition-colors"
            >
              Planifier un rendez-vous
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
