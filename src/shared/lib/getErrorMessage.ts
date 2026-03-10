export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong",
): string => {
  if (
    typeof error === "object" &&
    error !== null &&
    "data" in error &&
    typeof (error as any).data?.message === "string"
  ) {
    return (error as any).data.message;
  }

  return fallback;
};
