import { Button } from "@/components/Button";
import {
  ArrowRight,
  ArrowDown,
  ChevronDown,
  Download,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";
const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "Figma",
  "Git",
  "GitHub Actions",
  "JAVA",
  "C",
  "SQL"
];

const skillsRow1 = skills.slice(0, 8);
const skillsRow2 = skills.slice(8);

// Generated once at module level — stable across all re-renders
const dots = Array.from({ length: 30 }, () => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  duration: `${15 + Math.random() * 20}s`,
  delay: `${Math.random() * 5}s`,
}));

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/70 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,var(--color-background)_80%)] opacity-90" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: dot.left,
              top: dot.top,
              animation: `slow-drift ${dot.duration} ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-36 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 lg:pr-6" >
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary border border-primary/20">
                <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                Software Engineer • React Specialist
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7.5xl font-bold leading-tight tracking-tight animate-fade-in animation-delay-100">
                Crafting <span className="text-primary glow-text bg-gradient-to-r from-[#20b2a6] to-[#60e3d6] bg-clip-text text-transparent">digital</span>
                <br />
                experiences with
                <br />
                <span className="font-serif italic font-normal text-white">
                  precision.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I'm Abhilash — a software engineer and Master of Computer Applications specializing in
                React, Next.js, and TypeScript. I build scalable, high-performance web
                applications that users love.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button size="lg" href="#contact">
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton href="/resume.pdf" download="Abhilash_Resume.pdf">
                <Download className="w-5 h-5" />
                Download CV
              </AnimatedBorderButton>
            </div>

          </div>

          {/* Right Column - Profile Image & Socials */}
          <div className="relative flex flex-col sm:flex-row-reverse items-center justify-center gap-6 animate-fade-in animation-delay-300 lg:-translate-y-3 md:-translate-y-1">
            {/* Profile Image Wrapper */}
            <div className="relative max-w-98 w-full">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2.5 glow-border border border-primary/20">
                <img
                  src="/profile-photo.jpeg"
                  alt="Abhilash N"
                  className="w-full aspect-[4/5] object-cover rounded-3xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 border border-white/10 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>

                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 border border-white/10 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">5+</div>
                  <div className="text-xs text-muted-foreground">
                    Years Exp.
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical Social Links Beside Profile Picture */}
            <div className="flex sm:flex-col flex-row gap-4 z-20">
              {[
                { icon: FaGithub, href: "https://github.com/abhilash-n", label: "GitHub" },
                { icon: FaLinkedin, href: "https://linkedin.com/in/abhilash-n", label: "LinkedIn" },
                { icon: FaTwitter, href: "https://twitter.com/abhilash_n", label: "Twitter" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 border border-border/40 rounded-full glass flex items-center justify-center hover:bg-primary/10 hover:text-primary hover:border-primary/40 hover:-translate-y-1 sm:hover:-translate-x-1 sm:hover:translate-y-0 transition-all duration-300 shadow-lg"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-8 animate-fade-in animation-delay-600">
          <p className="text-lg md:text-xl font-semibold text-white mb-12 text-center flex items-center justify-center gap-2 tracking-wide">
            Technologies I work with <ArrowDown className="w-5 h-5 text-primary animate-bounce" />
          </p>
          <div className="relative overflow-hidden flex flex-col gap-8">
            {/* Gradient Masks */}
            <div
              className="absolute left-0 top-0 bottom-0 w-32
             bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-32
             bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"
            />

            {/* Row 1 - Left to Right */}
            <div className="flex animate-marquee">
              {[...skillsRow1, ...skillsRow1].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-2">
                  <span className="text-3xl md:text-4xl font-semibold text-muted-foreground hover:text-white transition-colors duration-300">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            {/* Row 2 - Right to Left */}
            <div className="flex animate-marquee-reverse">
              {[...skillsRow2, ...skillsRow2].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-8 py-2">
                  <span className="text-3xl md:text-4xl font-semibold text-muted-foreground hover:text-white transition-colors duration-300">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};