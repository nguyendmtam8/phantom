export const nativeSecurityBoundary = Object.freeze({
  summary:
    "Protocol vectors, local device identity, explicit verification, encrypted messages, encrypted attachments, and disabled native registration runtime are mandatory.",
  sharedProtocolVectorsRequired: true,
  telegramIdentityDependency: "forbidden",
  plaintextMessages: "forbidden",
  plaintextAttachments: "forbidden",
  tokenIssuance: "disabled",
  privateKeyExport: "forbidden",
  runtimeNetworkAccess: "forbidden_until_native_registration_enablement",
  productionRelease: "forbidden",
});
