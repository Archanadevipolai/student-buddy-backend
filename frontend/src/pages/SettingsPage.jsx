import PageHeader from "../components/common/PageHeader";
import PhasePlaceholder from "../components/common/PhasePlaceholder";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Security, notifications and revision cadence." />
      <PhasePlaceholder feature="Settings" />
    </>
  );
}
