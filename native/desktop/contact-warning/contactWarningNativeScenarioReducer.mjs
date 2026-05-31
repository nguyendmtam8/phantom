import {
  createContactWarningNativeScenarioReducer,
} from "../../shared/contact-warning/contactWarningNativeScenarioReducer.mjs";

export const CONTACT_WARNING_NATIVE_SCENARIO_REDUCER = createContactWarningNativeScenarioReducer("desktop", [
  "desktop contact warning reducer",
  "desktop explicit confirmation reducer event",
  "desktop local trust removal reducer event",
]);

export function runContactWarningNativeScenarioReducer() {
  return CONTACT_WARNING_NATIVE_SCENARIO_REDUCER;
}
