import PageHeader from "../components/common/PageHeader";
import PhasePlaceholder from "../components/common/PhasePlaceholder";

export default function ProblemsPage() {
  return (
    <>
      <PageHeader
        title="Problems"
        description="Everything you have logged, searchable by topic, difficulty and platform."
      />
      <PhasePlaceholder feature="The problem library" />
    </>
  );
}
