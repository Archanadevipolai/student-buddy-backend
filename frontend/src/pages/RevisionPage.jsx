import PageHeader from "../components/common/PageHeader";
import PhasePlaceholder from "../components/common/PhasePlaceholder";

export default function RevisionPage() {
  return (
    <>
      <PageHeader
        title="Revision"
        description="Spaced-repetition queue so the problems you solved actually stick."
      />
      <PhasePlaceholder feature="The revision queue" />
    </>
  );
}
