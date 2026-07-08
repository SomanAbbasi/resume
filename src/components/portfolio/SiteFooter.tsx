import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Github, Linkedin, Mail, MapPin, Phone, FileText } from "lucide-react";
import { SiCodeforces, SiFiverr, SiLeetcode, SiUpwork } from "react-icons/si";
import { navLinks, personalInfo } from "@/lib/data";
import { profileImageAlt } from "@/lib/seo";

const footerLinks = [
  ...navLinks,
  { label: "Authority Page", href: "/soman-abbasi" },
];

const socialLinks = [
  { icon: Github, href: personalInfo.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: SiCodeforces, href: personalInfo.codeforces, label: "Codeforces" },
  { icon: SiLeetcode, href: personalInfo.leetcode, label: "LeetCode" },
  { icon: SiFiverr, href: personalInfo.fiverr, label: "Fiverr" },
  { icon: SiUpwork, href: personalInfo.upwork, label: "Upwork" },
];

const SiteFooter = () => {
  const { resolvedTheme } = useTheme();
  const profileSrc =
    resolvedTheme === "light"
      ? personalInfo.profileImageLight
      : personalInfo.profileImageDark;
  const [imageLoadFailed, setImageLoadFailed] = useState(false);

  useEffect(() => {
    setImageLoadFailed(false);
  }, [profileSrc]);

  const initials = personalInfo.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 2);

  return (
    <footer className="border-t border-border bg-card/30">
      <div className="section-container py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border"
                style={{ background: "var(--gradient-primary)" }}
              >
                {!imageLoadFailed ? (
                  <img
                    src={profileSrc}
                    alt={profileImageAlt}
                    className="h-full w-full object-cover object-[50%_28%]"
                    loading="lazy"
                    onError={() => setImageLoadFailed(true)}
                  />
                ) : (
                  <span className="text-sm font-bold text-primary-foreground">
                    {initials}
                  </span>
                )}
              </span>
              <div>
                <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {personalInfo.name}
                </p>
                <p className="text-xs text-muted-foreground">{personalInfo.title}</p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-xs">
              {personalInfo.tagline}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin size={14} className="shrink-0 text-primary" />
              {personalInfo.location}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-wide">
              Navigation
            </h3>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-wide">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${personalInfo.secondaryEmail}`}
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail size={15} className="shrink-0 text-primary" />
                  {personalInfo.secondaryEmail}
                </a>
              </li>
              {personalInfo.phone ? (
                <li>
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Phone size={15} className="shrink-0 text-primary" />
                    {personalInfo.phone}
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <FileText size={15} className="shrink-0 text-primary" />
                  Download Resume
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground tracking-wide">
              Profiles
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="glass-card flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
              Open to full-time roles, freelance work, and collaborations.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href="https://www.somanabbasi.tech"
              className="hover:text-foreground transition-colors"
            >
              somanabbasi.tech
            </a>
            <span className="hidden sm:inline text-border">|</span>
            <a href="/llms.txt" className="hover:text-foreground transition-colors">
              AI Profile
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
