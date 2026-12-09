import { Github, Twitter, Mail, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t fold-crease mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-lg font-bold gradient-text-primary">Origami AI</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Master the art of building AI agents through interactive, origami-themed education.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-modules"
                >
                  Modules
                </button>
              </li>
              <li>
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-about"
                >
                  About Hackathon
                </button>
              </li>
              <li>
                <button
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-resources"
                >
                  Resources
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              <button
                className="w-9 h-9 flex items-center justify-center rounded-md border hover-elevate"
                data-testid="button-github"
              >
                <Github className="w-4 h-4" />
              </button>
              <button
                className="w-9 h-9 flex items-center justify-center rounded-md border hover-elevate"
                data-testid="button-twitter"
              >
                <Twitter className="w-4 h-4" />
              </button>
              <button
                className="w-9 h-9 flex items-center justify-center rounded-md border hover-elevate"
                data-testid="button-email"
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t fold-crease text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Origami AI Hackathon. Crafted with precision and creativity.</p>
        </div>
      </div>
    </footer>
  );
}
