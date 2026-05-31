import {
  createContactWarningNativeScenarioReducer,
} from "../../shared/contact-warning/contactWarningNativeScenarioReducer.mjs";

export const CONTACT_WARNING_NATIVE_SCENARIO_REDUCER = createContactWarningNativeScenarioReducer("android", [
  "Android contact warning reducer",
  "Android explicit confirmation reducer event",
  "Android local trust removal reducer event",
]);

export function runContactWarningNativeScenarioReducer() {
  return CONTACT_WARNING_NATIVE_SCENARIO_REDUCER;
}
