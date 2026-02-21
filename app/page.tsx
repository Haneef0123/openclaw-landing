import { ArrowRight, Bot, Workflow, Code2, Rocket, Github, Twitter, MessageCircle } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 mb-8">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm text-white/70">Now in Beta</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
            Build with AI Agents
          </h1>
          
          <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto mb-10">
            OpenClaw orchestrates multi-agent AI workflows for planning, development, 
            and deployment. Ship production-quality software faster.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://github.com/openclaw/openclaw" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition"
            >
              <Github className="w-5 h-5" />
              Get Started
              <ArrowRight className="w-4 h-4" />
            </a>
            <a 
              href="#features" 
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 rounded-full font-semibold hover:bg-white/5 transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white mb-1">12</div>
              <div className="text-white/50 text-sm">AI Agents</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-1">3x</div>
              <div className="text-white/50 text-sm">Lower Token Cost</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-1">50+</div>
              <div className="text-white/50 text-sm">Projects Shipped</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-1">0</div>
              <div className="text-white/50 text-sm">Context Lost</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              From idea to deployed product with a team of specialized AI agents
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center mb-6">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Product Planning</h3>
              <p className="text-white/60">
                Product Owner, Business Analyst, and Architect agents create briefs, 
                PRDs, and technical specifications.
              </p>
            </div>
            
            <div className="group p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Development</h3>
              <p className="text-white/60">
                Developer agents implement stories with red-green-refactor methodology, 
                code review, and quality gates.
              </p>
            </div>
            
            <div className="group p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center mb-6">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Deployment</h3>
              <p className="text-white/60">
                Auto-deploy to Vercel, GitHub Pages, or your infrastructure. 
                Every commit triggers a deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-24 px-6 lg:px-8 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                The BMad Method
              </h2>
              <p className="text-white/60 text-lg mb-8">
                Built on the proven BMad Method for AI-driven development. 
                12 specialized agents working together to ship your product.
              </p>
              <ul className="space-y-4">
                {[
                  'Product Owner creates the vision',
                  'Business Analyst writes requirements',
                  'Architect designs the system',
                  'Developers write production code',
                  'Reviewers ensure quality',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center text-sm">
                      ✓
                    </div>
                    <span className="text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-purple-500/20 blur-3xl"></div>
              <div className="relative p-8 rounded-2xl border border-white/10 bg-black/50 backdrop-blur">
                <Workflow className="w-16 h-16 text-white/20 mb-4" />
                <pre className="text-sm text-white/60 overflow-x-auto">
{`Planning → Development → Review → Deploy
   ↓           ↓           ↓         ↓
Product     Dev Story   Code      Vercel
Owner       Agent       Review    Deploy
   ↓           ↓           ↓         ↓
PRD         Tests       QA        Live`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to build?
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto">
            Join the beta and start shipping with AI agents. 
            Open source and free to use.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://github.com/openclaw/openclaw" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition"
            >
              <Github className="w-5 h-5" />
              Star on GitHub
            </a>
            <a 
              href="https://discord.com/invite/clawd" 
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 rounded-full font-semibold hover:bg-white/5 transition"
            >
              <MessageCircle className="w-5 h-5" />
              Join Discord
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">OC</span>
            </div>
            <span className="font-semibold">OpenClaw</span>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-white/50">
            <a href="https://github.com/openclaw/openclaw" className="hover:text-white transition">GitHub</a>
            <a href="https://discord.com/invite/clawd" className="hover:text-white transition">Discord</a>
            <a href="https://docs.openclaw.ai" className="hover:text-white transition">Docs</a>
          </div>
          
          <div className="text-sm text-white/30">
            © 2026 OpenClaw. Open source.
          </div>
        </div>
      </footer>
    </main>
  )
}
