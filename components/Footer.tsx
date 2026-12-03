import React from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const linkClassName =
  "text-gray-400 font-semibold hover:underline hover:text-purple-300";

const ExternalLink = ({
  href,
  label,
  children,
}: {
  href: string;
  label?: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    className={linkClassName}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
  >
    {children}
  </a>
);

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 p-6 mt-4 mb-8">
      <div className="grid grid-cols-1 gap-6 text-center">
        <ul className="list-none p-0 m-0">
          <li className="inline mr-4">
            <ExternalLink href="https://github.com/erictehyc" label="GitHub">
              <FaGithub className="inline text-2xl" aria-hidden="true" />
            </ExternalLink>
          </li>
          <li className="inline mr-4">
            <ExternalLink
              href="https://www.linkedin.com/in/yichangteh/"
              label="LinkedIn"
            >
              <FaLinkedin className="inline text-2xl" aria-hidden="true" />
            </ExternalLink>
          </li>
          <li className="inline">
            <ExternalLink
              href="https://www.instagram.com/eric_tehyc/"
              label="Instagram"
            >
              <FaInstagram className="inline text-2xl" aria-hidden="true" />
            </ExternalLink>
          </li>
        </ul>
        <div>
          <p className="text-sm mb-2">
            &copy; {new Date().getFullYear()} Yi Chang (Eric) Teh. All rights
            reserved.
          </p>
          <p className="text-sm">
            Built with{" "}
            <ExternalLink href="https://nextjs.org">Next.js</ExternalLink> and{" "}
            <ExternalLink href="https://tailwindcss.com">Tailwind CSS</ExternalLink>{" "}
            with components from{" "}
            <ExternalLink href="https://ui.aceternity.com">Aceternity UI</ExternalLink>
          </p>
          <p className="text-sm">
            Deployed on <ExternalLink href="https://vercel.com">Vercel</ExternalLink>
            , with email services powered by{" "}
            <ExternalLink href="https://resend.com">Resend</ExternalLink>.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
