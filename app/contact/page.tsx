import type { Metadata } from "next"

import { InfoPage, InfoSection } from "@/components/info-page"
import { pageMetadata } from "@/lib/seo"
import { REPO_URL } from "@/lib/site"

const description =
  "How to report a website issue or share feedback about the Nombre provisional academic project."

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description,
  path: "/contact",
  locale: "en_US",
})

export default function ContactPage() {
  return (
    <InfoPage
      lang="en"
      eyebrow="Academic project"
      title="Contact"
      highlight="Contact"
      intro="This is a class project, not a commercial service. Feedback and issue reports are welcome through the public repository."
      backLabel="← Back to the homepage"
    >
      <InfoSection title="Report an issue or suggestion">
        <p>
          The public project repository on GitHub is the contact channel for
          comments about the website, bug reports, and suggestions. You can open
          an issue at{" "}
          <a
            href={`${REPO_URL}/issues`}
            rel="noopener noreferrer"
            target="_blank"
          >
            the project issue tracker
          </a>
          . GitHub requires an account to post. Issues are public, so do not
          include passwords, personal information, or private details in a
          report.
        </p>
      </InfoSection>

      <InfoSection title="What to expect">
        <p>
          This is an academic project in development, with no company or
          commercial support team behind it. Replies may take time and are not
          guaranteed. There is no public support email, phone number, or postal
          address. Please use the issue tracker for project feedback rather than
          treating this website as customer support for a released product.
        </p>
      </InfoSection>

      <InfoSection title="Before posting">
        <p>
          The Spanish homepage includes a FAQ that covers the study app concept,
          its planned controls, and privacy questions. For project background,
          see the About page; for the website&apos;s data handling, see Privacy.
          The desktop application is not yet available to download, so
          installation or account support is not currently offered.
        </p>
      </InfoSection>
    </InfoPage>
  )
}
