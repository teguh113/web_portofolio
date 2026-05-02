import { Github, Linkedin, Twitter, Mail, Heart, Instagram } from 'lucide-react'

export default function Footer() {
  // Get the current year dynamically
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <a href="#" className="text-2xl font-bold gradient-text tracking-tighter">
            TEGUH SUSILO
          </a>
          <p className="text-slate-500 text-sm max-w-xs text-center md:text-left">
            Telecommunications Engineering student & Digital Solution Developer.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-4">
            {[
              { Icon: Github, href: 'https://github.com/teguh113' },
              { Icon: Linkedin, href: 'https://www.linkedin.com/in/teguh-susilo-19b412404' },
              { Icon: Instagram, href: 'https://www.instagram.com/teguh_susilo1' },
            ].map(({ Icon, href }, i) => (
              <a 
                key={i} 
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label={`Social Link ${i + 1}`}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
          {/* Copyright and Name */}
          <p className="text-sm text-slate-500 font-medium flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> &copy; {currentYear} Teguh Susilo

          </p>
        </div>
      </div>
    </footer>
  )
}
