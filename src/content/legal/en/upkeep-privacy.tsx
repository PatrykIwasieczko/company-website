import { getSiteContent } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

const linkClassName =
  "text-foreground underline-offset-4 hover:underline";

export const upkeepPrivacyMeta = {
  lastUpdated: "December 11, 2026",
  title: "Upkeep Privacy Policy",
  description:
    "How Upkeep handles information — local-first ownership data, optional notifications, backups you export, and Firebase crash/diagnostics.",
} as const;

export function UpkeepPrivacyPolicy({ locale }: { locale: Locale }) {
  const { owner } = getSiteContent(locale);

  return (
    <div className="mt-10 space-y-8 text-muted-foreground">
      <p className="leading-relaxed">
        This Privacy Policy describes how{" "}
        <strong className="text-foreground">Upkeep</strong> (&quot;the App&quot;),
        developed by{" "}
        <strong className="text-foreground">{owner.googlePlayName}</strong>{" "}
        (&quot;we&quot;, &quot;us&quot;, or &quot;the developer&quot;), handles
        information when you use the App on Android (and later other platforms
        where published).
      </p>
      <p className="leading-relaxed">
        Upkeep is a personal ownership / life-care app. You track assets and
        recurring care schedules (for example a car, boiler, passport, or tax
        deadline), receive an optional daily digest reminder, and may keep a
        light service history including optional cost notes when you complete
        work.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">1. Summary</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            We do <strong className="text-foreground">not</strong> create user
            accounts in the current version of the App.
          </li>
          <li>
            Your assets, schedules, and history are stored{" "}
            <strong className="text-foreground">on your device</strong> by
            default.
          </li>
          <li>
            We do <strong className="text-foreground">not</strong> show ads and
            do <strong className="text-foreground">not</strong> sell your
            personal data.
          </li>
          <li>
            The App may send{" "}
            <strong className="text-foreground">crash reports</strong> and{" "}
            <strong className="text-foreground">limited diagnostics /
            analytics</strong>{" "}
            to Firebase (Google) so we can keep the App stable and understand
            coarse usage — not the contents of your assets or notes.
          </li>
          <li>
            Backups are{" "}
            <strong className="text-foreground">user-initiated</strong> exports
            you share yourself; we do not automatically upload your database.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          2. Information stored on your device
        </h2>
        <p className="mt-3 leading-relaxed">
          The App stores the following{" "}
          <strong className="text-foreground">locally</strong> on your phone
          (SQLite database and app preferences):
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-4 font-medium text-foreground">Data</th>
                <th className="py-2 font-medium text-foreground">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">
                  Assets (names, categories, optional warranty / expiry /
                  details)
                </td>
                <td className="py-3">
                  So you can track what you own and related life commitments
                </td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">
                  Maintenance schedules (due dates, repeat rules, priorities,
                  reminder preferences)
                </td>
                <td className="py-3">
                  So Home and digests know what needs care
                </td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">
                  Completion history (optional notes, cost, meter, performed-by)
                </td>
                <td className="py-3">
                  Service log and optional spend awareness on device
                </td>
              </tr>
              <tr className="align-top">
                <td className="py-3 pr-4">
                  App settings (notifications on/off, digest time, onboarding /
                  backup hints)
                </td>
                <td className="py-3">To remember your preferences</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 leading-relaxed">
          This information stays on your device unless{" "}
          <strong className="text-foreground">you</strong> export a backup or
          share a file. Uninstalling the App or clearing App storage removes
          local data. We do not have remote access to your local database.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          3. Information we may receive via Firebase
        </h2>
        <p className="mt-3 leading-relaxed">
          The App uses Google Firebase services:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">Firebase Crashlytics</strong> —
            crash and error reports (stack traces, device/OS info, App version)
            so we can fix bugs. Collection is intended for release builds.
          </li>
          <li>
            <strong className="text-foreground">Firebase Analytics</strong> —
            limited, non-content events (for example that the App opened or that
            a feature was used). We design events so they do{" "}
            <strong className="text-foreground">not</strong> include asset
            names, notes, costs, or other personal content you enter.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          Google processes this data as a service provider under its policies.
          See{" "}
          <a
            href="https://policies.google.com/privacy"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href="https://firebase.google.com/support/privacy"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            Firebase Privacy and Security
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">4. Permissions</h2>
        <p className="mt-3 leading-relaxed">
          Depending on the platform, the App may request:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">Notifications</strong> —
            optional daily digest reminders about care that is due. You can turn
            digests off in Settings.
          </li>
          <li>
            <strong className="text-foreground">Exact alarms / schedule</strong>{" "}
            (Android) — to deliver the digest at the time you choose when the
            platform requires it.
          </li>
          <li>
            <strong className="text-foreground">Share / files</strong> — only
            when you export or import a backup JSON file you choose.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          The App does not request contacts, precise location, microphone, or
          camera in the current version.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          5. Backups you export
        </h2>
        <p className="mt-3 leading-relaxed">
          Export creates a JSON file on your device and opens the system share
          sheet. Wherever you send that file (email, cloud drive, messaging) is
          under{" "}
          <strong className="text-foreground">your</strong> control and that
          service&apos;s terms. Import replaces all local App data with the
          contents of a file you select.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          6. Future features (cloud sync / Premium)
        </h2>
        <p className="mt-3 leading-relaxed">
          A later version may offer optional cloud sync, accounts, or paid
          Premium features (for example multi-device restore or household
          sharing). If we add those, we will update this Privacy Policy and the
          store Data safety disclosures before or when those features ship.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          7. Children&apos;s privacy
        </h2>
        <p className="mt-3 leading-relaxed">
          The App is not directed at children. We do not knowingly collect
          personal information from children. If you believe a child has sent us
          personal information by email, contact us and we will delete it.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">8. Data security</h2>
        <p className="mt-3 leading-relaxed">
          Local data is protected by your device&apos;s normal security (lock
          screen, OS app sandbox). Crash and analytics traffic uses the security
          provided by Firebase / Google. No method of storage or transmission is
          100% secure; protect your device as you would for any app that holds
          personal notes.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          9. Changes to this policy
        </h2>
        <p className="mt-3 leading-relaxed">
          We may update this Privacy Policy from time to time. The &quot;Last
          updated&quot; date at the top will change when we do. Continued use of
          the App after an update means you accept the revised policy. For
          material changes, we may also note them in the store listing when
          practical.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">10. Your choices</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Turn notifications off in{" "}
            <strong className="text-foreground">Settings</strong> or in system
            settings.
          </li>
          <li>
            Export a backup before clearing data, switching phones, or
            uninstalling.
          </li>
          <li>
            Delete local data by clearing App storage or uninstalling the App.
          </li>
          <li>Contact us (below) with privacy questions or deletion requests for information you emailed us.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">11. Contact</h2>
        <p className="mt-3 leading-relaxed">
          For privacy questions about Upkeep, contact:
        </p>
        <ul className="mt-3 list-none space-y-2 leading-relaxed">
          <li>
            <strong className="text-foreground">Email:</strong>{" "}
            <a href={`mailto:${owner.email}`} className={linkClassName}>
              {owner.email}
            </a>
          </li>
          <li>
            <strong className="text-foreground">Developer:</strong>{" "}
            {owner.googlePlayName}
          </li>
          <li>
            <strong className="text-foreground">App:</strong> Upkeep (Google Play)
          </li>
          <li>
            <strong className="text-foreground">Package:</strong>{" "}
            com.jordijor.upkeep
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          12. Governing note
        </h2>
        <p className="mt-3 leading-relaxed">
          This policy is provided to explain how Upkeep handles information. It
          is not legal advice. If you need formal legal review for your
          jurisdiction, consult a qualified professional.
        </p>
      </section>
    </div>
  );
}
