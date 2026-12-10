import { Faq } from "@/components/faq"
import { FinalCta } from "@/components/final-cta"
import { Hero } from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { SoftwareApplicationJsonLd } from "@/components/json-ld"
import { MascotSection } from "@/components/mascot-section"
import { Navbar } from "@/components/navbar"
import { SiteFooter } from "@/components/site-footer"
import { StudyApp } from "@/components/study-app"

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="text-ink">
        <Hero />
        <HowItWorks />
        <MascotSection />
        <StudyApp />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <SoftwareApplicationJsonLd />
    </>
  )
}
