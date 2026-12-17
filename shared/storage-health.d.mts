export interface StorageEstimateResult {
  supported: boolean;
  usage: number | null;
  quota: number | null;
  available: number | null;
  percentUsed: number | null;
  persisted: boolean | null;
  errorName?: string;
}

export interface PersistentStorageResult {
  supported: boolean;
  granted: boolean;
  alreadyPersisted: boolean;
  errorName?: string;
}

export interface StorageManagerLike {
  estimate?: () => Promise<{ usage?: number; quota?: number }>;
  persisted?: () => Promise<boolean>;
  persist?: () => Promise<boolean>;
}

export interface StorageFailure {
  owner: string;
  operation: string;
  errorName: string;
  quotaExceeded: boolean;
  createdAt: number;
  retryAvailable: boolean;
}

export function isQuotaExceededError(error: unknown): boolean;
export function formatStorageBytes(value: number | null): string;
export function estimateStorage(storageManager?: StorageManagerLike | null): Promise<StorageEstimateResult>;
export function requestPersistentStorage(storageManager?: StorageManagerLike | null): Promise<PersistentStorageResult>;
export function reportStorageFailure(
  owner: string,
  operation: string,
  error?: unknown,
  retry?: () => boolean | void | Promise<boolean | void>
): StorageFailure;
export function reportStorageRecovered(owner: string): boolean;
export function getStorageFailures(): StorageFailure[];
export function retryStorageFailure(owner: string): Promise<boolean>;
export function showStorageHealthPanel(): boolean;
export const STORAGE_FAILURE_EVENT: string;
export const STORAGE_RECOVERED_EVENT: string;
