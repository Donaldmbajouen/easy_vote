import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { ProblemSolution } from "@/components/landing/problem-solution"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Features } from "@/components/landing/features"
import { Payments } from "@/components/landing/payments"
import { UseCases } from "@/components/landing/use-cases"
import { PastCompetitions } from "@/components/landing/past-competitions"
import { Certification } from "@/components/landing/certification"
import { WhyChooseUs } from "@/components/landing/why-choose-us"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import { ScrollToTop } from "@/components/landing/scroll-to-top"

export default function Landing() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProblemSolution />
      <HowItWorks />
      <Features />
      <Payments />
      <UseCases />
      <PastCompetitions />
      <Certification />
      <div className="h-16 bg-background lg:h-20" />
      <WhyChooseUs />
      <CTA />
      <Footer />
      <ScrollToTop />
    </>
  )
}
