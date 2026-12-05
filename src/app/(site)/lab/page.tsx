import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { ExperimentGrid } from "@/features/lab";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "Small front-end experiments: dithered landscapes drawn on a canvas, sprites that follow the cursor, and other things built to try an idea.",
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <Container>
      <ExperimentGrid />
    </Container>
  );
}
