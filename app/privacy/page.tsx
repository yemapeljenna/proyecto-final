import type { Metadata } from "next"

import { InfoPage, InfoSection } from "@/components/info-page"
import { pageMetadata } from "@/lib/seo"

const description =
  "Privacy information for this academic project website and the Windows app concept in development."

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description,
  path: "/privacy",
  locale: "en_US",
})

export default function PrivacyPage() {
  return (
    <InfoPage
      lang="en"
      eyebrow="Academic project"
      title="Privacy"
      highlight="Privacy"
      intro="This page explains what the project website stores and what the app concept is designed to inspect. It is an academic project, not a commercial service."
      backLabel="← Back to the homepage"
    >
      <InfoSection title="This website">
        <p>
          The landing page has no forms, registration, analytics, advertising,
          or tracking cookies. It does not collect personal information through
          a form. The site&apos;s fonts and animated pet are served by the
          website, without calls to third-party services while you browse. The
          site is hosted on Vercel, which may process technical visit
          information such as IP address and browser type to operate and protect
          the hosting service under its own privacy policy.
        </p>
      </InfoSection>

      <InfoSection title="Theme preference">
        <p>
          If you switch between light and dark themes, the choice is stored in
          your browser&apos;s local storage so the website can remember it next
          time. That preference is not sent anywhere by this project and can be
          removed in your browser settings.
        </p>
      </InfoSection>

      <InfoSection title="The desktop app concept">
        <p>
          The Windows application is still in development and is not publicly
          available to download. Its current design describes checking the name
          of the active program and the title of its window to detect possible
          distractions. It does not read what the user types. The user is
          intended to be able to pause, mute, hide, or switch the pet to neutral
          mode. This page will need an update if the implemented app handles
          data differently from this design.
        </p>
      </InfoSection>

      <InfoSection title="Scope of this information">
        <p>
          This page describes the website and the current application design in
          plain language. It is not a legal document prepared by a lawyer. No
          company, postal address, or business contact details are associated
          with this academic project.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
