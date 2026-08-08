import { Construction } from "lucide-react";
import EmptyState from "../ui/EmptyState";

/**
 * Placeholder used by routes whose data comes from the existing backend.
 * Intentionally renders no sample data — screens are filled in phase by phase.
 */
export default function PhasePlaceholder({ feature, description }) {
  return (
    <EmptyState
      icon={Construction}
      title={`${feature} is not wired up yet`}
      description={
        description ??
        "This screen is part of the Phase 0 foundation. It will be connected to the existing Express API in a later phase."
      }
    />
  );
}
