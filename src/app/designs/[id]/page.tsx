import { notFound } from "next/navigation";
import { ConceptStorybookWorld } from "@/components/designs/ConceptStorybookWorld";
import { ConceptCosmicArcade } from "@/components/designs/ConceptCosmicArcade";
import { ConceptKineticEditorial } from "@/components/designs/ConceptKineticEditorial";
import { ConceptJungleTrail } from "@/components/designs/ConceptJungleTrail";

export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }];
}

export default async function DesignConceptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  switch (id) {
    case "1":
      return <ConceptStorybookWorld />;
    case "2":
      return <ConceptCosmicArcade />;
    case "3":
      return <ConceptKineticEditorial />;
    case "4":
      return <ConceptJungleTrail />;
    default:
      notFound();
  }
}
