import { lazy, Suspense } from "react";
import { isWebGLAvailable } from "@/lib/webgl";
import { CSSParticles } from "./CSSParticles";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

// Only downloaded if WebGL is actually available — Three.js never loaded otherwise
const BackgroundParticles3D = lazy(() => import("./BackgroundParticles3D"));

export function BackgroundParticles() {
  if (!isWebGLAvailable()) return <CSSParticles />;
  return (
    <WebGLErrorBoundary fallback={<CSSParticles />}>
      <Suspense fallback={null}>
        <BackgroundParticles3D />
      </Suspense>
    </WebGLErrorBoundary>
  );
}
