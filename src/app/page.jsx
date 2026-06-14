import { Suspense } from "react";
import Storefront from "../components/Storefront";

export default function Home() {
  return (
    <Suspense fallback={null}>
      <Storefront />
    </Suspense>
  );
}
