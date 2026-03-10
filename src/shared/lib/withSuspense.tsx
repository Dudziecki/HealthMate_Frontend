import { type ReactNode, Suspense } from "react";

export const withSuspense = (node: ReactNode) => (
  <Suspense fallback={<div>Загрузка</div>}>{node}</Suspense>
);
