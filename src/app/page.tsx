import Link from "next/link"
import { Video, Sparkles, Zap, Mic } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Create stunning videos with{" "}
              <span className="text-primary">AI</span> in minutes
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Transform your scripts into professional videos with AI-powered
              voiceovers, scene generation, and automatic editing. No design
              skills required.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="gap-2" asChild>
                <Link href="/create">
                  <Sparkles className="h-5 w-5" />
                  Create Video
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/signup">Get started free</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-center text-3xl font-bold">Why Klipy?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Professional video creation powered by AI. Simple, fast, and
          production-ready.
        </p>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            icon={<Video className="h-8 w-8 text-primary" />}
            title="AI Scene Generation"
            description="Automatically generate relevant visuals for each scene from your script. No stock footage hunting."
          />
          <FeatureCard
            icon={<Mic className="h-8 w-8 text-primary" />}
            title="Natural Voiceovers"
            description="Choose from multiple AI voices. Natural-sounding narration in various accents and styles."
          />
          <FeatureCard
            icon={<Zap className="h-8 w-8 text-primary" />}
            title="Lightning Fast"
            description="Generate complete videos in minutes. Perfect for content creators and marketers."
          />
          <FeatureCard
            icon={<Sparkles className="h-8 w-8 text-primary" />}
            title="One-Click Export"
            description="Export in multiple formats. Ready for YouTube, TikTok, Instagram, and more."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-muted/30 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold">Ready to create?</h2>
          <p className="mt-2 text-muted-foreground">
            Join thousands of creators using Klipy to produce professional
            videos.
          </p>
          <Button size="lg" className="mt-6" asChild>
            <Link href="/signup">Start free trial</Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Klipy. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-primary/50">
      <div className="mb-4">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
