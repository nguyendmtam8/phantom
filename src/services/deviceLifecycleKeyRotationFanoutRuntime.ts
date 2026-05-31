import type { DeviceLifecycleMutationResult } from "./deviceLifecycleMutationService.js";
import {
  buildDeviceLifecycleKeyRotationFanoutPlanFromLookup,
  orchestrateDeviceLifecycleKeyRotationFanout,
  type DeviceLifecycleKeyRotationFanoutBroadcast,
  type DeviceLifecycleKeyRotationFanoutOrchestrationResult,
  type DeviceLifecycleKeyRotationFanoutResult,
} from "./deviceLifecycleKeyRotationFanout.js";
import { getUserSessions } from "./sessionService.js";

export function buildDeviceLifecycleKeyRotationFanoutPlanFromActiveUserSessions(
  result: DeviceLifecycleMutationResult,
  issuedAt = new Date().toISOString(),
): Promise<DeviceLifecycleKeyRotationFanoutResult> {
  return buildDeviceLifecycleKeyRotationFanoutPlanFromLookup(result, getUserSessions, issuedAt);
}

export function orchestrateDeviceLifecycleKeyRotationFanoutFromActiveUserSessions(
  result: DeviceLifecycleMutationResult,
  broadcast: DeviceLifecycleKeyRotationFanoutBroadcast,
  issuedAt = new Date().toISOString(),
): Promise<DeviceLifecycleKeyRotationFanoutOrchestrationResult> {
  return orchestrateDeviceLifecycleKeyRotationFanout(result, {
    lookupUserSessions: getUserSessions,
    broadcast,
    issuedAt,
  });
}
