import { useParams } from "react-router";
import { useQuery } from "convex/react";
import { api } from "convex/_generated/api";
import type { Id } from "convex/_generated/dataModel";
import { ClientOnly } from "~/components/ClientOnly";
import ClientCanvas from "~/components/canvas/ClientCanvas";
import { useClientId } from "~/hooks/useClientId";

export default function ProjectCanvas() {
  const { projectId } = useParams();
  const clientId = useClientId();
  const project = useQuery(
    api.projects.get,
    clientId
      ? ({ id: projectId as Id<"projects">, clientId } as any)
      : ("skip" as any)
  );

  if (!project && project !== undefined) {
    return (
      <div className="flex h-[calc(100vh-var(--header-height))] items-center justify-center">
        <p className="text-muted-foreground">Project not found</p>
      </div>
    );
  }

  return (
    <ClientOnly
      fallback={
        <div className="flex h-[calc(100vh-var(--header-height))] items-center justify-center">
          <p className="text-muted-foreground">Loading canvas...</p>
        </div>
      }
    >
      <ClientCanvas projectId={projectId as Id<"projects">} />
    </ClientOnly>
  );
}
