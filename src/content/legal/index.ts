import type { Locale } from "@/lib/i18n";

import {
  FlowbitPrivacyPolicy as FlowbitPrivacyEn,
  flowbitPrivacyMeta as flowbitPrivacyMetaEn,
} from "./en/flowbit-privacy";
import {
  GenericProjectPrivacy as GenericPrivacyEn,
  genericPrivacyMeta as genericPrivacyMetaEn,
} from "./en/generic-privacy";
import {
  NoWezZgadnijPrivacyPolicy as NoWezPrivacyEn,
  noWezZgadnijPrivacyMeta as noWezPrivacyMetaEn,
} from "./en/no-wez-zgadnij-privacy";
import {
  SitePrivacyPolicy as SitePrivacyEn,
  sitePrivacyMeta as sitePrivacyMetaEn,
} from "./en/site-privacy";
import {
  ProjectTerms as TermsEn,
  termsMeta as termsMetaEn,
} from "./en/terms";
import {
  UpkeepPrivacyPolicy as UpkeepPrivacyEn,
  upkeepPrivacyMeta as upkeepPrivacyMetaEn,
} from "./en/upkeep-privacy";
import {
  FlowbitPrivacyPolicy as FlowbitPrivacyPl,
  flowbitPrivacyMeta as flowbitPrivacyMetaPl,
} from "./pl/flowbit-privacy";
import {
  GenericProjectPrivacy as GenericPrivacyPl,
  genericPrivacyMeta as genericPrivacyMetaPl,
} from "./pl/generic-privacy";
import {
  NoWezZgadnijPrivacyPolicy as NoWezPrivacyPl,
  noWezZgadnijPrivacyMeta as noWezPrivacyMetaPl,
} from "./pl/no-wez-zgadnij-privacy";
import {
  SitePrivacyPolicy as SitePrivacyPl,
  sitePrivacyMeta as sitePrivacyMetaPl,
} from "./pl/site-privacy";
import {
  ProjectTerms as TermsPl,
  termsMeta as termsMetaPl,
} from "./pl/terms";
import {
  UpkeepPrivacyPolicy as UpkeepPrivacyPl,
  upkeepPrivacyMeta as upkeepPrivacyMetaPl,
} from "./pl/upkeep-privacy";

export function getSitePrivacy(locale: Locale) {
  return locale === "pl"
    ? { Policy: SitePrivacyPl, meta: sitePrivacyMetaPl }
    : { Policy: SitePrivacyEn, meta: sitePrivacyMetaEn };
}

export function getProjectTerms(locale: Locale) {
  return locale === "pl"
    ? { Terms: TermsPl, meta: termsMetaPl }
    : { Terms: TermsEn, meta: termsMetaEn };
}

export function getGenericProjectPrivacy(locale: Locale) {
  return locale === "pl"
    ? { Policy: GenericPrivacyPl, meta: genericPrivacyMetaPl }
    : { Policy: GenericPrivacyEn, meta: genericPrivacyMetaEn };
}

export function getDedicatedProjectPrivacy(locale: Locale, slug: string) {
  if (slug === "upkeep") {
    return locale === "pl"
      ? {
          Policy: UpkeepPrivacyPl,
          meta: upkeepPrivacyMetaPl,
          heading: "Polityka prywatności Upkeep",
        }
      : {
          Policy: UpkeepPrivacyEn,
          meta: upkeepPrivacyMetaEn,
          heading: "Privacy Policy for Upkeep",
        };
  }

  if (slug === "flowbit") {
    return locale === "pl"
      ? {
          Policy: FlowbitPrivacyPl,
          meta: flowbitPrivacyMetaPl,
          heading: "Polityka prywatności FlowBit",
        }
      : {
          Policy: FlowbitPrivacyEn,
          meta: flowbitPrivacyMetaEn,
          heading: "Privacy Policy for FlowBit",
        };
  }

  if (slug === "no-wez-zgadnij") {
    return locale === "pl"
      ? {
          Policy: NoWezPrivacyPl,
          meta: noWezPrivacyMetaPl,
          heading: "Polityka prywatności No weź zgadnij",
        }
      : {
          Policy: NoWezPrivacyEn,
          meta: noWezPrivacyMetaEn,
          heading: "Privacy Policy for No weź zgadnij",
        };
  }

  return null;
}
