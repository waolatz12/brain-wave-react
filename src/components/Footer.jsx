import { brainwave } from "../assets";
import { socials as socialLinks } from "../constants";

const Footer = () => {
  return (
    <footer className="border-t border-n-6">
      <div className="brainwave-container flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
        <a href="#hero" aria-label="Back to top">
          <img src={brainwave} width={190} height={40} alt="Brainwave" />
        </a>
        <p className="caption text-n-4">
          © {new Date().getFullYear()} Brainwave. All rights reserved.
        </p>
        <ul className="flex gap-3">
          {socialLinks.map((social) => (
            <li key={social.id}>
              <a
                href={social.url}
                aria-label={social.title}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-n-1/10 transition-colors hover:border-color-1"
              >
                <img src={social.iconUrl} width={16} height={16} alt="" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
