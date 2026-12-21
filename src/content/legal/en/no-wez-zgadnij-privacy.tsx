import { getSiteContent } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

const linkClassName =
  "text-foreground underline-offset-4 hover:underline";

export const noWezZgadnijPrivacyMeta = {
  lastUpdated: "December 21, 2026",
  title: "No weź zgadnij Privacy Policy",
  description:
    "How No weź zgadnij handles information — local game settings, Firebase analytics and crash reporting, with no ads and no in-app purchases in the current release.",
} as const;

export function NoWezZgadnijPrivacyPolicy({ locale }: { locale: Locale }) {
  const { owner } = getSiteContent(locale);

  return (
    <div className="mt-10 space-y-8 text-muted-foreground">
      <p className="leading-relaxed">
        This privacy policy applies to the mobile application{" "}
        <strong className="text-foreground">No weź zgadnij</strong> (the
        “App”). By using the App, you agree to the practices described below.
      </p>
      <p className="leading-relaxed">
        Publisher:{" "}
        <strong className="text-foreground">{owner.googlePlayName}</strong>{" "}
        (Ars Cras Patryk Iwasieczko). Contact:{" "}
        <a href={`mailto:${owner.email}`} className={linkClassName}>
          {owner.email}
        </a>
        . Android package:{" "}
        <strong className="text-foreground">com.jordijor.nowezzgadnij</strong>.
      </p>

      <section>
        <h2 className="text-xl font-medium text-foreground">1. Who we are</h2>
        <p className="mt-3 leading-relaxed">
          The App is published by{" "}
          <strong className="text-foreground">{owner.googlePlayName}</strong> /{" "}
          <strong className="text-foreground">Ars Cras Patryk Iwasieczko</strong>.
        </p>
        <p className="mt-3 leading-relaxed">
          For privacy questions, contact:{" "}
          <a href={`mailto:${owner.email}`} className={linkClassName}>
            {owner.email}
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          2. What the App does
        </h2>
        <p className="mt-3 leading-relaxed">
          No weź zgadnij is a party word game. Core gameplay (words, scores,
          timers, settings) runs on your device.
        </p>
        <p className="mt-3 leading-relaxed">The App may also use the internet for:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>usage analytics,</li>
          <li>crash reporting.</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          <strong className="text-foreground">
            Current release (year-end promo):
          </strong>{" "}
          the App is free with{" "}
          <strong className="text-foreground">no advertising</strong> and{" "}
          <strong className="text-foreground">no in-app purchases</strong>. An
          optional external “buy me a coffee” tip link may appear in settings;
          that is not a Google Play purchase and is handled entirely by the
          third-party tip site.
        </p>
        <p className="mt-3 leading-relaxed">
          There is{" "}
          <strong className="text-foreground">no account registration</strong>{" "}
          inside the App.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          3. Information we process
        </h2>
        <h3 className="mt-4 text-lg font-medium text-foreground">
          3.1 Data stored only on your device
        </h3>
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

        <h3 className="mt-4 text-lg font-medium text-foreground">
          3.2 Analytics and crash reports
        </h3>
        <p className="mt-3 leading-relaxed">
          We use{" "}
          <strong className="text-foreground">Firebase Analytics</strong> and{" "}
          <strong className="text-foreground">Firebase Crashlytics</strong>{" "}
          (Google). These services may process:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            app version, device model, OS version, language, and
            country/region (as provided by the SDK),
          </li>
          <li>anonymous or pseudonymous app instance identifiers,</li>
          <li>
            usage events such as: app open, game mode, play style, category
            played, round started or finished (including aggregate score and
            skip counts —{" "}
            <strong className="text-foreground">not</strong> team names),
          </li>
          <li>crash logs and diagnostic information.</li>
        </ul>
        <p className="mt-3 leading-relaxed">
          We use this to understand which categories and modes are popular,
          fix bugs, and improve the App. We do{" "}
          <strong className="text-foreground">not</strong> intentionally
          collect your name, email address, or contacts through game
          analytics.
        </p>

        <h3 className="mt-4 text-lg font-medium text-foreground">
          3.3 Advertising and purchases
        </h3>
        <p className="mt-3 leading-relaxed">
          The <strong className="text-foreground">current version</strong> of
          the App does <strong className="text-foreground">not</strong> show
          ads and does <strong className="text-foreground">not</strong> offer
          in-app purchases. We do{" "}
          <strong className="text-foreground">not</strong> use AdMob or Google
          Play Billing in this build.
        </p>
        <p className="mt-3 leading-relaxed">
          If a future version reintroduces ads or paid features, this policy
          will be updated before those features ship.
        </p>

        <h3 className="mt-4 text-lg font-medium text-foreground">
          3.4 What we do not sell
        </h3>
        <p className="mt-3 leading-relaxed">
          We do <strong className="text-foreground">not</strong> sell your
          personal data.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          4. Legal bases (EEA / UK where applicable)
        </h2>
        <p className="mt-3 leading-relaxed">
          Depending on your region, processing may rely on:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong className="text-foreground">
              contract / service delivery
            </strong>{" "}
            — providing the game,
          </li>
          <li>
            <strong className="text-foreground">legitimate interests</strong> —
            analytics and crash reporting to keep the App stable and improve
            it.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">5. Retention</h2>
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
          6. Your choices and rights
        </h2>
        <p className="mt-3 leading-relaxed">You can:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>change game settings in the App,</li>
          <li>clear local data in Android settings or by uninstalling,</li>
          <li>
            contact us about privacy rights (access, deletion, objection, and
            similar, where applicable):{" "}
            <a href={`mailto:${owner.email}`} className={linkClassName}>
              {owner.email}
            </a>.
          </li>
        </ul>
        <p className="mt-3 leading-relaxed">
          If you are in the EEA or UK, you may also contact your local data
          protection authority.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">7. Children</h2>
        <p className="mt-3 leading-relaxed">
          The App is a general-audience party game. It is not directed at
          children under 13 (or the higher minimum age required in your
          country). Do not use the App if you are under that age.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          8. Third-party services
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
          Their privacy policies apply to data they process.
        </p>
        <p className="mt-3 leading-relaxed">
          An optional tip link (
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
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">
          9. Languages and future updates
        </h2>
        <p className="mt-3 leading-relaxed">
          The same Android app may later offer additional languages. This
          policy covers{" "}
          <strong className="text-foreground">No weź zgadnij</strong> and any
          localized store title under the same publisher listing, unless a
          separate policy URL is published.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">10. Changes</h2>
        <p className="mt-3 leading-relaxed">
          We may update this policy when features change. The “Last updated”
          date will change. Material changes may also be noted in the Play
          Store listing or in the App.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-medium text-foreground">11. Contact</h2>
        <p className="mt-3 leading-relaxed">
          Email:{" "}
          <a href={`mailto:${owner.email}`} className={linkClassName}>
            {owner.email}
          </a>
        </p>
        <p className="mt-3 leading-relaxed">
          Play Console publisher name: {owner.googlePlayName}
        </p>
      </section>
    </div>
  );
}
