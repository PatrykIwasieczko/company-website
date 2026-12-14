import { getSiteContent } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

const linkClassName =
  "text-foreground underline-offset-4 hover:underline";

export const noWezZgadnijPrivacyMeta = {
  lastUpdated: "December 14, 2026",
  title: "No weź zgadnij Privacy Policy",
  description:
    "How No weź zgadnij handles information — local game settings, Firebase analytics and crash reporting, with no ads and no in-app purchases in the current release.",
} as const;

export function NoWezZgadnijPrivacyPolicy({ locale }: { locale: Locale }) {
  const { owner } = getSiteContent(locale);

  return (
    <div className="mt-10 space-y-8 text-muted-foreground">
      <p className="leading-relaxed">
        This Privacy Policy describes how{" "}
        <strong className="text-foreground">No weź zgadnij</strong> (&quot;the
        App&quot;), published by{" "}
        <strong className="text-foreground">{owner.googlePlayName}</strong> /{" "}
        <strong className="text-foreground">Ars Cras Patryk Iwasieczko</strong>{" "}
        (&quot;we&quot;, &quot;us&quot;, or &quot;the developer&quot;), handles
        information when you use the App on Android.
      </p>
      <p className="leading-relaxed">
        No weź zgadnij is a party word game. Core gameplay (words, scores,
        timers, settings) runs on your device. The current release is a year-end
        promo: the App is free with{" "}
        <strong className="text-foreground">no advertising</strong> and{" "}
        <strong className="text-foreground">no in-app purchases</strong>.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">1. Summary</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            We do <strong className="text-foreground">not</strong> create user
            accounts in the App.
          </li>
          <li>
            Game settings, team names, and any in-progress tournament save are
            stored <strong className="text-foreground">on your device</strong>.
          </li>
          <li>
            The current version has{" "}
            <strong className="text-foreground">no ads</strong> and{" "}
            <strong className="text-foreground">no Google Play purchases</strong>
            . An optional external tip link (&quot;buy me a coffee&quot;) may
            appear in settings; that is not an in-app purchase.
          </li>
          <li>
            The App may use the internet for{" "}
            <strong className="text-foreground">Firebase Analytics</strong> and{" "}
            <strong className="text-foreground">Firebase Crashlytics</strong> so
            we can understand coarse usage and fix crashes.
          </li>
          <li>
            We do <strong className="text-foreground">not</strong> sell your
            personal data.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          2. Information stored on your device
        </h2>
        <p className="mt-3 leading-relaxed">
          We store locally on your device (for example via on-device
          preferences):
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            game settings (play style, round time, sound, tutorial seen, promo
            banner dismissed),
          </li>
          <li>recently used team names,</li>
          <li>
            in-progress tournament snapshot (teams, scores, round progress —
            stored only on device).
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          This data stays on your device unless you back up or transfer the
          device using your OS or Google account tools.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          3. Analytics and crash reports
        </h2>
        <p className="mt-3 leading-relaxed">
          We use <strong className="text-foreground">Firebase Analytics</strong>{" "}
          and <strong className="text-foreground">Firebase Crashlytics</strong>{" "}
          (Google). These services may process:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            app version, device model, OS version, language, and country/region
            (as provided by the SDK),
          </li>
          <li>anonymous or pseudonymous app instance identifiers,</li>
          <li>
            usage events such as app open, game mode, play style, category
            played, round started or finished (including aggregate score and
            skip counts — <strong className="text-foreground">not</strong> team
            names),
          </li>
          <li>crash logs and diagnostic information.</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          We do <strong className="text-foreground">not</strong> intentionally
          collect your name, email address, or contacts through game analytics.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          4. Advertising and purchases
        </h2>
        <p className="mt-3 leading-relaxed">
          The <strong className="text-foreground">current version</strong> of
          the App does <strong className="text-foreground">not</strong> show ads
          and does <strong className="text-foreground">not</strong> offer
          in-app purchases. We do not use AdMob or Google Play Billing in this
          build.
        </p>
        <p className="mt-3 leading-relaxed">
          If a future version reintroduces ads or paid features, this policy
          will be updated before those features ship.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          5. Legal bases (EEA / UK where applicable)
        </h2>
        <p className="mt-3 leading-relaxed">
          Depending on your region, processing may rely on contract / service
          delivery (providing the game) and legitimate interests (analytics and
          crash reporting to keep the App stable and improve it).
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">6. Retention</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Local settings: until you clear app data or uninstall the App.
          </li>
          <li>
            Analytics and crash data: retained according to Firebase / Google
            retention settings.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          7. Your choices and rights
        </h2>
        <p className="mt-3 leading-relaxed">You can:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>change game settings in the App,</li>
          <li>
            clear local data in Android settings or by uninstalling,
          </li>
          <li>
            contact us about privacy rights (access, deletion, objection, and
            similar, where applicable).
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          If you are in the EEA or UK, you may also contact your local data
          protection authority.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">8. Children</h2>
        <p className="mt-3 leading-relaxed">
          The App is a general-audience party game. It is not directed at
          children under 13 (or the higher minimum age required in your
          country). Do not use the App if you are under that age.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          9. Third-party services
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-4 font-medium text-foreground">
                  Service
                </th>
                <th className="py-2 font-medium text-foreground">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">Google Play</td>
                <td className="py-3">Distribution</td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">Firebase Analytics</td>
                <td className="py-3">Usage analytics</td>
              </tr>
              <tr className="border-b border-border/60 align-top">
                <td className="py-3 pr-4">Firebase Crashlytics</td>
                <td className="py-3">Crash reporting</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 leading-relaxed">
          Their privacy policies apply to data they process. An optional tip
          link (for example{" "}
          <a
            href="https://buycoffee.to/jordijor"
            className={linkClassName}
            target="_blank"
            rel="noopener noreferrer"
          >
            buycoffee.to/jordijor
          </a>
          ) opens in an external browser and is governed by that service&apos;s
          own terms.
        </p>
        <p className="mt-3 leading-relaxed">
          See also{" "}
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
            Firebase Privacy
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">10. Changes</h2>
        <p className="mt-3 leading-relaxed">
          We may update this policy when features change. The &quot;Last
          updated&quot; date will change. Material changes may also be noted in
          the Play Store listing or in the App.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">11. Contact</h2>
        <p className="mt-3 leading-relaxed">
          For privacy questions about No weź zgadnij, contact{" "}
          <a href={`mailto:${owner.email}`} className={linkClassName}>
            {owner.email}
          </a>
          . Play Console publisher name: {owner.googlePlayName}.
        </p>
      </section>
    </div>
  );
}
