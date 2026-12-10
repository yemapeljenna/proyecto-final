import type { Metadata } from "next"

import { InfoPage, InfoSection } from "@/components/info-page"
import { pageMetadata } from "@/lib/seo"
import { APP_NAME, REPO_URL } from "@/lib/site"

const description =
  "About Nombre provisional, an academic Windows study app project with a virtual pet that gives reminders when you get distracted."

export const metadata: Metadata = pageMetadata({
  title: "About the project",
  description,
  path: "/about",
  locale: "en_US",
})

export default function AboutPage() {
  return (
    <InfoPage
      lang="en"
      eyebrow="Academic project"
      title="About the project"
      highlight="project"
      intro="A Windows study app concept, developed as a final project for a vocational web development course."
      backLabel="← Back to the homepage"
    >
      <InfoSection title="What the app is">
        <p>
          {APP_NAME} is an in-development idea for a Windows desktop study app.
          A virtual pet stays in a corner of the screen while the user works and
          gives a humorous reminder when they get distracted. The planned app
          focuses on the name of the foreground program and its window title; it
          does not read what the user types. It is designed to accompany study
          sessions without locking the computer or taking control away from the
          user.
        </p>
      </InfoSection>

      <InfoSection title="How a study session is planned to work">
        <p>
          The user can write down a task, choose a session duration, and
          indicate websites needed for study. During a session the pet can
          prompt the user to return to the task. It can also be paused or muted,
          hidden, or switched to neutral mode. The project describes a session
          summary with time spent on task and distractions. These are features
          of the developing project, not a public download or a service that can
          be started from this website.
        </p>
      </InfoSection>

      <InfoSection title="Academic status and source code">
        <p>
          This website is part of a final project for the Web Application
          Development vocational course. The product name is provisional, the
          desktop app is still in development, and there is no company behind
          it. The landing page uses Next.js, React, and Tailwind CSS. Its source
          code is available in the public GitHub repository:{" "}
          <a href={REPO_URL} rel="noopener noreferrer" target="_blank">
            yemapeljenna/proyecto-final
          </a>
          .
        </p>
      </InfoSection>
    </InfoPage>
  )
}
