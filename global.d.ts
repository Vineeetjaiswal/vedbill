declare module 'sonner' {
  // Minimal declarations for sonner used in this project.
  // If you need full typings, replace these with accurate types or
  // install official types when they become available.

  import * as React from 'react'

  export const Toaster: React.FC<{
    position?: string
    richColors?: boolean
    expand?: boolean
  }>;

  export const toast: {
    (message: string | React.ReactNode, opts?: Record<string, any>): void;
    success(message: string | React.ReactNode, opts?: Record<string, any>): void;
    error(message: string | React.ReactNode, opts?: Record<string, any>): void;
    loading(message: string | React.ReactNode, opts?: Record<string, any>): void;
    dismiss(id?: string | number): void;
  };

  const _default: any;
  export default _default;
}
