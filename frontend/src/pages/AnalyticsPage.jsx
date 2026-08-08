import PageHeader from "../components/common/PageHeader";
import PhasePlaceholder from "../components/common/PhasePlaceholder";

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="Progress over time, difficulty mix, platform split and activity heatmap."
      />
      <PhasePlaceholder feature="Analytics" />
    </>
  );
}
