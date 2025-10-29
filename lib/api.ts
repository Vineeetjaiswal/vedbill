import { NextResponse } from "next/server";
import { isDev } from "./utils";

/**
 * Maps status codes to default messages.
 */
const defaultMessages: Record<number, string> = {
  400: "Invalid request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not found",
  500: "Something went wrong",
};

/**
 * Handles errors consistently in API routes.
 *
 * @param err - The caught error
 * @param status - HTTP status code (default 500)
 * @param customMessage - Optional custom message to override default
 * @returns A NextResponse with error details
 */
export const handleApiError = (
  err: unknown,
  status: number = 500,
  customMessage?: string
) => {
  // Determine message to send
  const message = isDev
    ? err instanceof Error && err?.message
      ? err.message
      : String(err)
    : customMessage || defaultMessages[status] || "Something went wrong";

  // Log full error in development
  if (isDev) {
    console.error('API Error:', err);
  }

  return NextResponse.json({ detail: message }, { status });
};