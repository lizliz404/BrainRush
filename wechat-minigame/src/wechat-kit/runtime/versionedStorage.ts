import { getWx, type WxApi } from './wxTypes.js';
export interface KeyValueStorageLike { getItem(key: string): string | null; setItem(key: string, value: string): void; removeItem?(key: string): void }
export interface StorageEnvelope<T> { v: number; updatedAt: number; data: T }
export type MigrationMap = Record<number, (data: unknown) => unknown>;
export interface VersionedStorageOptions<T> {
  version: number; defaultValue: T | (() => T); migrations?: MigrationMap; legacyKeys?: string[];
  legacyReader?: (key: string, raw: string) => T | undefined; now?: () => number;
}
export function wxKeyValueStorage(wxApi?: WxApi): KeyValueStorageLike {
  const api = wxApi || getWx();
  return {
    getItem: function (key: string): string | null {
      try { const value = api.getStorageSync ? api.getStorageSync(key) : ''; return typeof value === 'string' && value.length > 0 ? value : null } catch { return null }
    },
    setItem: function (key: string, value: string): void { try { if (api.setStorageSync) api.setStorageSync(key, value) } catch { } },
    removeItem: function (key: string): void { try { if (api.removeStorageSync) api.removeStorageSync(key) } catch { } },
  };
}
function clone<T>(value: T): T { return JSON.parse(JSON.stringify(value)) as T }
export class VersionedStorage<T> {
  private readonly storage: KeyValueStorageLike; private readonly key: string; private readonly options: VersionedStorageOptions<T>;
  constructor(storage: KeyValueStorageLike, key: string, options: VersionedStorageOptions<T>) { this.storage = storage; this.key = key; this.options = options }
  private fallback(): T { const value = this.options.defaultValue; return clone(typeof value === 'function' ? (value as () => T)() : value) }
  private parse(raw: string): StorageEnvelope<T> | null { try { const p = JSON.parse(raw) as StorageEnvelope<T>; return p && typeof p === 'object' && typeof p.v === 'number' && 'data' in p ? p : null } catch { return null } }
  private now(): number { return this.options.now ? this.options.now() : Date.now() }
  private writeEnvelope(envelope: StorageEnvelope<T>): void { try { this.storage.setItem(this.key, JSON.stringify(envelope)) } catch { } }
  private migrate(envelope: StorageEnvelope<T>): T {
    const target = Math.max(1, this.options.version); let version = envelope.v; let data: unknown = envelope.data;
    if (version > target) return data as T;
    while (version < target) {
      const migration = this.options.migrations ? this.options.migrations[version] : undefined;
      data = migration ? migration(data) : data; version += 1;
    }
    if (envelope.v !== target) this.writeEnvelope({ v: target, updatedAt: this.now(), data: data as T });
    return data as T;
  }
  private readLegacy(): T | undefined {
    const keys = this.options.legacyKeys || [];
    for (let i = 0; i < keys.length; i += 1) {
      const raw = this.storage.getItem(keys[i]);
      if (!raw) continue;
      let data: T | undefined;
      if (this.options.legacyReader) data = this.options.legacyReader(keys[i], raw);
      else { try { data = JSON.parse(raw) as T } catch { data = raw as unknown as T } }
      if (data !== undefined) { this.write(data); return clone(data) }
    }
    return undefined;
  }
  read(): T {
    const raw = this.storage.getItem(this.key);
    if (raw) { const envelope = this.parse(raw); return envelope ? this.migrate(envelope) : this.fallback() }
    const legacy = this.readLegacy();
    return legacy === undefined ? this.fallback() : legacy;
  }
  write(data: T): void { this.writeEnvelope({ v: Math.max(1, this.options.version), updatedAt: this.now(), data: clone(data) }) }
  clear(): void { if (this.storage.removeItem) this.storage.removeItem(this.key) }
}
