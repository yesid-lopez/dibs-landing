import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage, List, Section, TextLink } from "@/components/legal";
import { getPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = getPageMetadata({
  title: "Privacy Policy (Android)",
  description:
    "Privacy policy for Dibs on Android. No account and no ads. Your household's tasks stay on your phone.",
  path: "/privacy/android",
});

const ML_KIT_DATA = "https://developers.google.com/ml-kit/android-data-disclosure";
const ANDROID_BACKUP = "https://support.google.com/android/answer/2819582";

/**
 * Written from the Android app's code (luloai/dibs-android), not from the iPhone app.
 * Update it before shipping household sync, or any new SDK or permission.
 */
export default function AndroidPrivacyPolicy() {
  return (
    <LegalPage>
      <h1 className="mb-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        Privacy Policy for {site.name} on Android
      </h1>
      <p className="mb-10 text-sm text-ink-500">
        Last updated: December 23, 2026
      </p>

      <p className="mb-10 leading-relaxed text-ink-800">
        <strong>{site.name}</strong> helps the people you live with share
        household tasks. This policy covers the Android app (package{" "}
        <code>com.lulo.dibs</code>). The short version: there is no account and
        there are no ads in {site.name}, and your household&apos;s data is kept
        on your phone. {site.company} does not run servers for {site.name} and
        does not receive your household&apos;s data. If you use the QR code
        scanner, which is made by Google, it sends Google technical data about
        the scanner and your phone (section 5). Using an iPhone? Read the{" "}
        <Link
          href="/privacy"
          className="text-tomato-700 underline underline-offset-2 hover:text-ink"
        >
          iPhone privacy policy
        </Link>
        .
      </p>

      <Section title="1. Who is responsible">
        <p className="leading-relaxed text-ink-800">
          {site.name} is made by {site.company}. For any question or request
          about your privacy, write to{" "}
          <TextLink href={`mailto:${site.supportEmail}`}>
            {site.supportEmail}
          </TextLink>
          .
        </p>
      </Section>

      <Section title="2. What the app stores and why">
        <p className="mb-3 leading-relaxed text-ink-800">
          {site.name} only keeps what you enter, so it can show your
          household&apos;s list and send your reminders:
        </p>
        <List
          items={[
            "The household name and each member's first name",
            "Tasks: title, who it is for, size, category, due date, repeat setting, and who finished it and when",
            "Categories, points, stamp cards and rewards",
            "Thank-you notes",
            "Settings such as notification times, appearance, voice language and list filters",
          ]}
        />
        <p className="mt-4 leading-relaxed text-ink-800">
          {site.name} does not ask for an account, email address or phone
          number, and does not access your location, contacts, photos or
          camera.
        </p>
      </Section>

      <Section title="3. Where it is kept">
        <List
          items={[
            "Everything above is saved in the app's private storage on your phone. Other apps cannot read it.",
            `${site.name} does not sync between phones on Android yet, and the app itself does not send your household's data over the internet.`,
            <>
              If you have turned on Android backup, Android may include the
              app&apos;s data in your Google account&apos;s backup, as it does
              for other apps. Google stores it in your account and, on Android 9
              or later with a screen lock, encrypts it with your screen lock.
              The same data can be copied when you move to a new phone. You can
              manage this in your phone&apos;s{" "}
              <TextLink href={ANDROID_BACKUP}>backup settings</TextLink>.
            </>,
            `No data is sold, and there are no advertising or tracking tools in ${site.name}. ${site.company} does not collect analytics. The only diagnostics and usage data is what Google's QR code scanner sends to Google (section 5).`,
          ]}
        />
      </Section>

      <Section title="4. Microphone and speech recognition">
        <p className="mb-3 leading-relaxed text-ink-800">
          Voice is optional. {site.name} asks for microphone permission the
          first time you use voice, and only listens while the voice screen is
          open.
        </p>
        <List
          items={[
            "Your speech is turned into text on your phone, by Android's on-device speech recognition. Dibs never uses an online speech recognition service.",
            "Before listening, Dibs checks on your phone that the app doing the recognition (on Pixel phones, Android System Intelligence) does not have Android's internet permission. Android doesn't let an app without that permission connect to the internet.",
            "If your phone has Android 11 or earlier, has no on-device speech recognition, or that check fails, voice is turned off and you add tasks by typing. Dibs never falls back to another recognizer.",
            "To recognise your household's words better, Dibs gives the on-device recognizer a short list of hints: member names, task titles, categories and rewards. They stay on your phone.",
            "The first time you use a language, your phone may need to download it for on-device recognition. That downloads the language, not what you say.",
            `${site.name} receives only the text. It turns the text into a task on your phone, does not save audio, and does not send audio or text to ${site.company} or anyone else.`,
            "You can turn the microphone off at any time in Android settings. The rest of the app keeps working.",
          ]}
        />
      </Section>

      <Section title="5. QR code scanner">
        <p className="mb-3 leading-relaxed text-ink-800">
          To join a household from a QR code, {site.name} opens Google Code
          Scanner, which is part of Google Play services.
        </p>
        <List
          items={[
            `The scanner shows its own camera screen, so ${site.name} never gets camera permission or camera images.`,
            "Google says the image is processed on the phone and that Google does not store the image or the result.",
            `${site.name} receives only the text of the code, and uses it only if it is a ${site.name} invite link.`,
            <>
              The scanner uses Google&apos;s ML Kit. When you use it, the ML Kit
              code inside {site.name} and Google Play services send Google
              technical data: for example device model, Android version,
              language, country and mobile network codes, the app&apos;s name
              and version, device or per-installation identifiers, performance
              data, scanner events and error codes. It does not include your
              household&apos;s data. Google describes this data in its{" "}
              <TextLink href={ML_KIT_DATA}>ML Kit data disclosure</TextLink>.
            </>,
            "Google uses this data for diagnostics and usage analytics. Google says it is encrypted in transit and that ML Kit does not transfer it to third parties.",
            `${site.company} does not receive this data. If you don't want it to be sent when you join a household, type the invite code or paste the invite link instead of scanning.`,
            "Google Play services may download the scanner when the app is installed.",
          ]}
        />
      </Section>

      <Section title="6. Invites and notifications">
        <List
          items={[
            "When you share an invite, Dibs hands the message to the app you choose, such as WhatsApp or Gmail, or copies it to your clipboard. That app's own privacy policy applies to what it sends.",
            "Reminders are scheduled on your phone. They are optional and can be turned off in Settings or in Android settings.",
          ]}
        />
      </Section>

      <Section title="7. How long it is kept and how to delete it">
        <List
          items={[
            "Your data is kept on your phone until you delete it.",
            "You can delete single tasks, notes, rewards and categories in the app.",
            "Delete household (or Leave household) in Settings removes the household and its tasks from your phone.",
            "Clearing the app's storage in Android settings, or uninstalling the app, removes everything, settings included.",
            "A copy in your Google account backup is managed by Google and can be removed in your Google account's backup settings.",
            "The identifier that the QR code scanner creates for this installation is deleted from your phone when you clear the app's storage or uninstall the app. Technical data already sent to Google is kept by Google under its own policies; we cannot access or delete it.",
            `Because ${site.company} does not receive your household's data, we have no copy to delete. Write to us if you need help.`,
          ]}
        />
      </Section>

      <Section title="8. Security">
        <p className="leading-relaxed text-ink-800">
          The data is protected by Android&apos;s app sandbox, which keeps it
          away from other apps, and by your phone&apos;s screen lock. No method
          of storage is completely secure, so keep your phone locked and only
          send invites to people you trust.
        </p>
      </Section>

      <Section title="9. Children's privacy">
        <p className="leading-relaxed text-ink-800">
          {site.name} is a household app and is not directed at children under
          13. We do not knowingly collect personal information from children.
          If you believe a child has entered personal information, contact us
          and we will help remove it.
        </p>
      </Section>

      <Section title="10. Changes to this policy">
        <p className="leading-relaxed text-ink-800">
          We will update this policy before {site.name} on Android starts
          syncing households or adds any new service. Changes will be posted on
          this page with a new date.
        </p>
      </Section>

      <Section title="11. Contact us">
        <p className="leading-relaxed text-ink-800">
          <strong>Email:</strong>{" "}
          <TextLink href={`mailto:${site.supportEmail}`}>
            {site.supportEmail}
          </TextLink>
        </p>
      </Section>
    </LegalPage>
  );
}
