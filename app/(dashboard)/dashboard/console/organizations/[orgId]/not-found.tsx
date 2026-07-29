import { EmptyState } from "@/components/dashboard/primitives";
import { Building2 } from "lucide-react";

export default function OrgNotFound() {
  return (
    <EmptyState
      icon={Building2}
      title="Organization not found"
      description="That organization doesn't exist or may have been removed."
      cta={{ label: "Back to organizations", href: "/dashboard/console/organizations" }}
    />
  );
}
