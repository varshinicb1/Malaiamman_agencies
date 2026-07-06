import { lazy, Suspense } from "react";
import { isWebGLAvailable } from "@/lib/webgl";
import { CSSLotus } from "./CSSLotus";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

// Only downloaded if WebGL is actually available — Three.js never loaded otherwise
const HeroLotus3D = lazy(() => import("./HeroLotus3D"));

export function HeroLotus() {
  if (!isWebGLAvailable()) return <CSSLotus />;
  return (
    <WebGLErrorBoundary fallback={<CSSLotus />}>
      <Suspense fallback={<CSSLotus />}>
        <HeroLotus3D />
      </Suspense>
    </WebGLErrorBoundary>
  );
}
