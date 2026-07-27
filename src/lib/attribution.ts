export type LeadAttribution = {
  source: string;
  medium: string;
  campaign: string;
  content: string;
  term: string;
  referrer: string;
  landingPage: string;
};

const STORAGE_KEY = "duoplex_attribution";

const emptyAttribution = (): LeadAttribution => ({
  source: "",
  medium: "",
  campaign: "",
  content: "",
  term: "",
  referrer: "",
  landingPage: "",
});

/** Read UTM params from the current URL and persist for the session. */
export function captureAttribution(
  searchParams: URLSearchParams,
  pathname: string
): LeadAttribution {
  if (typeof window === "undefined") return emptyAttribution();

  const incoming: LeadAttribution = {
    source: searchParams.get("utm_source") ?? "",
    medium: searchParams.get("utm_medium") ?? "",
    campaign: searchParams.get("utm_campaign") ?? "",
    content: searchParams.get("utm_content") ?? "",
    term: searchParams.get("utm_term") ?? "",
    referrer: document.referrer ?? "",
    landingPage: pathname,
  };

  const hasIncoming = Object.entries(incoming).some(
    ([key, value]) => key !== "referrer" && Boolean(value)
  );

  if (hasIncoming) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(incoming));
    return incoming;
  }

  const stored = sessionStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored) as LeadAttribution;
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  }

  if (pathname.startsWith("/linkedin")) {
    const linkedInDefault: LeadAttribution = {
      source: "linkedin",
      medium: "social",
      campaign: "",
      content: "",
      term: "",
      referrer: document.referrer ?? "",
      landingPage: pathname,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(linkedInDefault));
    return linkedInDefault;
  }

  return {
    ...emptyAttribution(),
    referrer: document.referrer ?? "",
    landingPage: pathname,
  };
}

export function formatAttributionForEmail(
  attribution: LeadAttribution
): { label: string; value: string }[] {
  const rows = [
    { label: "Lead source", value: attribution.source },
    { label: "Medium", value: attribution.medium },
    { label: "Campaign", value: attribution.campaign },
    { label: "Content", value: attribution.content },
    { label: "Term", value: attribution.term },
    { label: "Landing page", value: attribution.landingPage },
    { label: "Referrer", value: attribution.referrer },
  ];

  return rows.filter((row) => row.value.trim());
}
