import { useParams } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import PhasePlaceholder from "../components/common/PhasePlaceholder";

export default function ProblemDetailPage() {
  const { id } = useParams();

  return (
    <>
      <PageHeader
        title="Problem"
        description={`Notes, solution and AI assistance for problem ${id}.`}
      />
      <PhasePlaceholder feature="The problem detail view" />
    </>
  );
}
