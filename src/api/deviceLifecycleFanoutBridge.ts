import type {
  DeviceLifecycleKeyRotationFanoutBroadcast,
} from "../services/deviceLifecycleKeyRotationFanout.js";

let activeBroadcast: DeviceLifecycleKeyRotationFanoutBroadcast | null = null;

export function setDeviceLifecycleFanoutBroadcast(
  broadcast: DeviceLifecycleKeyRotationFanoutBroadcast,
): void {
  activeBroadcast = broadcast;
}

export function clearDeviceLifecycleFanoutBroadcastForTests(): void {
  activeBroadcast = null;
}

export const broadcastDeviceLifecycleKeyRotationEvent: DeviceLifecycleKeyRotationFanoutBroadcast = (
  sessionId,
  event,
) => {
  if (!activeBroadcast) {
    throw new Error("device_lifecycle_fanout_not_configured");
  }
  return activeBroadcast(sessionId, event);
};
