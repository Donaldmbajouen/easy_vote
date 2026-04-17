import { Navbar } from "@/components/landing/navbar"
import { ActiveContests } from "@/components/landing/active-contests"
import { Footer } from "@/components/landing/footer"
import { ScrollToTop } from "@/components/landing/scroll-to-top"

export default function Contests() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Page Hero Header - Specialized background */}
        <section className="relative overflow-hidden bg-foreground py-20 lg:py-28">
          {/* Animated Background effects */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full bg-primary/20 blur-[100px] animate-pulse" />
            <div className="absolute -left-20 -bottom-20 h-[300px] w-[300px] rounded-full bg-accent/20 blur-[80px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 text-center lg:px-8">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Concours <span className="text-primary">Actifs</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
              Découvrez les compétitions en cours et soutenez vos candidats favoris.
            </p>
          </div>
        </section>

        {/* List Section - Back to normal background */}
        <section className="bg-background py-16">
          <ActiveContests hideHeader={true} />
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
