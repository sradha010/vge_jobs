import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ArrowLeft } from "lucide-react";
import { jobs, CareerApplyPage } from "./career";

export const Route = createFileRoute("/career/$slug")({
  component: CareerSlugRoute,
});

function CareerSlugRoute() {
  const { slug } = useParams({ from: Route.id }) as { slug?: string };
  const job = slug ? jobs.find((j) => j.slug === slug) ?? null : null;

  if (!job) {
    return (
      <Layout>
        <div className="relative pt-28 pb-20">
          <div className="mx-auto max-w-5xl px-6">
            <Link
              to="/career"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft size={16} /> Back to careers
            </Link>

            <div className="mt-8 glass rounded-3xl p-10">
              <h1 className="text-4xl font-display font-semibold tracking-tight mb-4">Role not found</h1>
              <p className="text-muted-foreground leading-relaxed">We couldn't find that role. Please return to the careers list.</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return <CareerApplyPage job={job} />;
}
import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ArrowLeft } from "lucide-react";
import { jobs, CareerApplyPage } from "./career";

export const Route = createFileRoute("/career/$slug")({
  component: CareerSlugRoute,
});

function CareerSlugRoute() {
  const { slug } = useParams({ from: Route.id }) as { slug?: string };
  const job = slug ? jobs.find((j) => j.slug === slug) ?? null : null;

  if (!job) {
    return (
      <Layout>
        <div className="relative pt-28 pb-20">
          <div className="mx-auto max-w-5xl px-6">
            <Link
              to="/career"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft size={16} /> Back to careers
            </Link>

            <div className="mt-8 glass rounded-3xl p-10">
              <h1 className="text-4xl font-display font-semibold tracking-tight mb-4">Role not found</h1>
              <p className="text-muted-foreground leading-relaxed">We couldn't find that role. Please return to the careers list.</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return <CareerApplyPage job={job} />;
}
