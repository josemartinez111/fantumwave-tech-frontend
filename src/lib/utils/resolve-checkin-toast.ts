// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
//      LIB > UTILS > USE-ACTION-TOAST.TS
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { useToast } from 'primevue/usetoast';

// ---
// Shared error codes — every domain inherits these three.
// Add project-specific domain codes in src/api/errors/action-error-codes.ts
// and extend this union per domain as action classes are added.
// ---
export type SharedErrorCode = 'NETWORK_ERROR' | 'CONFIG_ERROR' | 'SERVER_ERROR';

export type ActionErrorToastData = {
  severity: 'success' | 'info' | 'warn' | 'error';
  summary: string;
  detail: string;
};

// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export const SHARED_ERROR_MESSAGES: Record<SharedErrorCode, ActionErrorToastData> = {
  NETWORK_ERROR: {
    severity: 'error',
    summary: 'Connection Error',
    detail: 'Could not reach the server. Check your internet connection and try again.',
  },
  CONFIG_ERROR: {
    severity: 'error',
    summary: 'Configuration Error',
    detail: 'A required setting is missing. Contact your administrator.',
  },
  SERVER_ERROR: {
    severity: 'error',
    summary: 'Server Error',
    detail: 'Something went wrong on the server. Try again or contact support.',
  },
};

// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// ---
// Generic shared toast composable — covers the three base codes every action domain uses.
// Domain-specific composables follow this same pattern: one per domain, each with its own
// Record<DomainCode, ActionErrorToastData> map in src/api/errors/action-error-codes.ts.
// useToast() resolves via ToastService registered in main.ts.
// ---
export const useSharedToast = () => {
  const toast = useToast();

  const showSharedErrorToast = (errorCode: SharedErrorCode): void => {
    const { severity, summary, detail } = SHARED_ERROR_MESSAGES[errorCode];
    toast.add({ severity, summary, detail, life: 5000 });
  };

  return { showSharedErrorToast };
};

// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
