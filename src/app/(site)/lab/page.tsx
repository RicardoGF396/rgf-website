import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { ExperimentGrid } from "@/features/lab";

export const metadata: Metadata = {
  title: "Lab",
};

export default function LabPage() {
  return (
    <Container>
      <ExperimentGrid />
    </Container>
  );
}
