import { motion, type Variants } from "framer-motion";
import { FaGithub, FaLinkedin, FaUser } from "react-icons/fa6";
import { intro } from "../../data/intro";
import { profile } from "../../data/portfolio";

const group: Variants = { show: { transition: { staggerChildren: 0.1 } } };
const item: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };
const button = "rounded-md px-5 py-3 font-medium transition-colors";

export function Hero() {
  return (
    <section id="home" className="relative isolate grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_30%,rgb(122_162_255/0.16),transparent_55%)]" />
      <motion.div className="lg:col-span-7" variants={group} initial="hidden" animate="show">
        <motion.p variants={item} className="mb-3 text-lg text-accent">{profile.name}, {profile.role}</motion.p>
        <motion.h1 variants={item} className="text-4xl font-semibold leading-tight lg:text-6xl">{profile.headline}</motion.h1>
        <motion.p variants={item} className="mt-5 max-w-xl text-muted">{intro.description}</motion.p>
        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className={`${button} bg-accent text-bg hover:bg-text`}>View projects</a>
          {intro.resumeUrl ? (
            <a href={intro.resumeUrl} download className={`${button} border border-border hover:border-accent`}>Download resume</a>
          ) : (
            <span className={`${button} border border-border text-muted`}>Resume coming soon</span>
          )}
        </motion.div>
        <motion.div variants={item} className="mt-6 flex gap-5 text-muted">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-accent"><FaGithub size={24} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-accent"><FaLinkedin size={24} /></a>
        </motion.div>
      </motion.div>
      <motion.div className="mx-auto w-full max-w-xs lg:col-span-5 lg:max-w-sm"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="grid aspect-square place-items-center overflow-hidden rounded-xl border border-border bg-surface">
          {intro.photoUrl ? (
            <img src={intro.photoUrl} alt={`Portrait of ${profile.name}`} className="size-full object-cover" />
          ) : (
            <FaUser role="img" aria-label="Profile photo placeholder" size={72} className="text-border" />
          )}
        </div>
      </motion.div>
    </section>
  );
}
