import { createFileRoute } from "@tanstack/react-router";
import { jobs, CareerApplyPage } from "./career";
export const Route = createFileRoute("/requirements")({
  validateSearch: (search) => ({ job: typeof search.job === "string" ? search.job : "" }),
  component: RequirementsPage,
});
function RequirementsPage() {
  const { job } = Route.useSearch();
  const selectedJob = jobs.find((j) => j.slug === job);
  if (!selectedJob) {
    return <div className="pt-32 text-center text-foreground"> Job not found </div>;
  }
  return <CareerApplyPage job={selectedJob} />;
}
