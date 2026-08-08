import PageHeader from "../components/common/PageHeader";
import PhasePlaceholder from "../components/common/PhasePlaceholder";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Your streak, solved problems and revision queue at a glance."
      />
      <PhasePlaceholder feature="The dashboard" />
    </>
  );
}
