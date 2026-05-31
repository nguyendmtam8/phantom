import {
  createContactWarningNativeScenarioReducer,
} from "../../shared/contact-warning/contactWarningNativeScenarioReducer.mjs";

export const CONTACT_WARNING_NATIVE_SCENARIO_REDUCER = createContactWarningNativeScenarioReducer("ios", [
  "iOS contact warning reducer",
  "iOS explicit confirmation reducer event",
  "iOS local trust removal reducer event",
]);

export function runContactWarningNativeScenarioReducer() {
  return CONTACT_WARNING_NATIVE_SCENARIO_REDUCER;
}
