export type InternalAddress = {
  kind: "external";
  domain: string;
  username: string;
};

export type ExternalAddress = {
  kind: "internal";
  firstName: string;
  lastName: string;
};

export type Address = InternalAddress | ExternalAddress;

export function formatAddresses(addresses: Address[]) {
  let formatted = "";
  for (const address of addresses) {
    if (address.kind === "internal") {
      formatted += `${address.firstName}.${address.lastName}@support.ai, `;
    }
    if (address.kind === "external") {
      formatted += `${address.username}@${address.domain}, `;
    }
  }
  return formatted.slice(0, -2);
}

export function findNumUniqueLabels(formattedAddresses: string[]): number {
  const setOfAdressess = new Set<string>(formattedAddresses);
  return setOfAdressess.size;
}

export function getFileLength(files: Map<string, string>, filename: string) {
  const foundFile = files.get(filename);
  const bitEncoder = new TextEncoder();
  return bitEncoder.encode(foundFile).length;
}

// export type MailPreferences = {
//   [key: string]: boolean;
// };
export type MailPreferences = {
  [key: PropertyKey]: boolean | string;
  readonly doNotDisturb: boolean;
  readonly outOfOffice: boolean;
};

export function setPreference(
  preferences: MailPreferences,
  key: string,
  value: boolean
) {
  const exists = key in preferences;
  preferences[key] = value;
  return exists;
}

export const defaultPreferences = {
  name: "Kreese",
  doNotDisturb: false,
  outOfOffice: false,
} as const;

export const defaultPreferencesRuntime = Object.freeze({
  name: "Kreese",
  doNotDisturb: false,
  outOfOffice: false,
});

export function configurePreferences(
  doNotDisturb: boolean,
  outOfOffice: boolean
): MailPreferences;

export function configurePreferences(
  doNotDisturb: boolean,
  outOfOffice: boolean | string,
  useSystemTheme?: boolean,
  theme?: string
): MailPreferences {
  if (typeof outOfOffice === "string") {
    return {
      doNotDisturb: false,
      outOfOffice: false,
      useSystemTheme: doNotDisturb,
      theme: outOfOffice,
    };
  } else if (useSystemTheme !== undefined && theme !== undefined) {
    return {
      doNotDisturb: doNotDisturb,
      outOfOffice: outOfOffice,
      useSystemTheme: useSystemTheme,
      theme: theme,
    };
  } else {
    return {
      doNotDisturb: doNotDisturb,
      outOfOffice: outOfOffice,
    };
  }
}
