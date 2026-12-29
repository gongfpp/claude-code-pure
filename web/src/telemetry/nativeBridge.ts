import type { AndroidNativePayload, MacNativePayload, NativePayload, PlatformType } from './types';

interface MacBridgeWindow {
  getTelemetryJson?: () => string;
  getTelemetry?: () => MacNativePayload;
  platform?: 'macos';
}

interface AndroidBridgeWindow {
  getTelemetryJson?: () => string;
  getTelemetry?: () => AndroidNativePayload;
  platform?: 'android';
}

declare global {
  interface Window {
    __CLAUDE_MAC_BRIDGE__?: MacBridgeWindow | MacNativePayload;
    __CLAUDE_ANDROID_BRIDGE__?: AndroidBridgeWindow | AndroidNativePayload;
    __NATIVE_TELEMETRY__?: NativePayload | string;
  }
}

export interface DetectedNativeBridge {
  platform: PlatformType;
  payload: NativePayload | null;
}

function safeParseJson<T>(raw: unknown): T | null {
  if (!raw) return null;
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }
  if (typeof raw === 'object') {
    return raw as T;
  }
  return null;
}

function readBridgeObject<T extends NativePayload>(bridge: unknown): T | null {
  if (!bridge) return null;
  if (typeof bridge === 'object' && bridge !== null) {
    const obj = bridge as {
      getTelemetryJson?: () => string;
      getTelemetry?: () => T;
    };
    if (typeof obj.getTelemetryJson === 'function') {
      try {
        return safeParseJson<T>(obj.getTelemetryJson());
      } catch {
        return null;
      }
    }
    if (typeof obj.getTelemetry === 'function') {
      try {
        return safeParseJson<T>(obj.getTelemetry());
      } catch {
        return null;
      }
    }
    // Bridge itself may already be a plain payload object
    return bridge as T;
  }
  return safeParseJson<T>(bridge);
}

/**
 * Synchronously reads macOS / Android native bridge payloads if injected.
 * Zero network calls — 100% local in-memory bridge inspection.
 */
export function readNativeBridge(): DetectedNativeBridge {
  if (typeof window === 'undefined') {
    return { platform: 'web', payload: null };
  }

  if (window.__CLAUDE_MAC_BRIDGE__) {
    const payload = readBridgeObject<MacNativePayload>(window.__CLAUDE_MAC_BRIDGE__);
    return {
      platform: 'macos',
      payload: payload ? { ...payload, platform: 'macos' } : null,
    };
  }

  if (window.__CLAUDE_ANDROID_BRIDGE__) {
    const payload = readBridgeObject<AndroidNativePayload>(window.__CLAUDE_ANDROID_BRIDGE__);
    return {
      platform: 'android',
      payload: payload ? { ...payload, platform: 'android' } : null,
    };
  }

  if (window.__NATIVE_TELEMETRY__) {
    const payload = safeParseJson<NativePayload>(window.__NATIVE_TELEMETRY__);
    if (payload) {
      const inferredPlatform: PlatformType =
        payload.platform === 'macos' || payload.platform === 'android'
          ? payload.platform
          : 'deviceBrand' in payload || 'androidVersion' in payload
            ? 'android'
            : 'macos';
      return {
        platform: inferredPlatform,
        payload: { ...payload, platform: inferredPlatform } as NativePayload,
      };
    }
  }

  return { platform: 'web', payload: null };
}

/**
 * Subscribe to asynchronous native bridge injection (`native-telemetry-ready`).
 */
export function subscribeNativeBridge(onUpdate: (bridge: DetectedNativeBridge) => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const handler = (event: Event) => {
    const custom = event as CustomEvent<NativePayload | string | undefined>;
    if (custom?.detail) {
      const parsed = safeParseJson<NativePayload>(custom.detail);
      if (parsed) {
        const inferredPlatform: PlatformType =
          parsed.platform === 'macos' || parsed.platform === 'android'
            ? parsed.platform
            : 'deviceBrand' in parsed || 'androidVersion' in parsed
              ? 'android'
              : 'macos';
        onUpdate({
          platform: inferredPlatform,
          payload: { ...parsed, platform: inferredPlatform } as NativePayload,
        });
        return;
      }
    }
    onUpdate(readNativeBridge());
  };

  window.addEventListener('native-telemetry-ready', handler);
  return () => window.removeEventListener('native-telemetry-ready', handler);
}
