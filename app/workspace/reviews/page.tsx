import { Badge, ButtonLink, MetricCard, PageHeader, Panel } from "@/components/ui";
import { WorkspaceFooter } from "@/components/workspace-shell";
import { getReviewsByCompany, primaryCompany } from "@/lib/workspace-data";

export default function ReviewsPage() {
  const dayReviews = getReviewsByCompany(primaryCompany.id);
  const positive = dayReviews.filter((review) => review.sentiment === "positive");
  const attention = dayReviews.filter(
    (review) => review.followUpState === "needs_attention"
  );

  return (
    <>
      <PageHeader
        eyebrow="Customer Experience"
        title="Automate the review ask without losing control of service recovery."
        detail="Completed experiences can trigger WhatsApp, SMS, or email follow-up automatically while weaker feedback stays private for a manager response."
        actions={
          <>
            <ButtonLink href="/workspace">Back to overview</ButtonLink>
            <ButtonLink href="/workspace/bookings" secondary>
              Link back to bookings
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard
          label="Review records"
          value={String(dayReviews.length)}
          detail="Post-activity conversations tracked per company"
          accent="sky"
        />
        <MetricCard
          label="Positive sentiment"
          value={String(positive.length)}
          detail="Candidates for public review requests"
          accent="teal"
        />
        <MetricCard
          label="Needs attention"
          value={String(attention.length)}
          detail="Private recovery before public outreach"
          accent="orange"
        />
      </div>

      <Panel
        title="Follow-up pipeline"
        detail="Managers can see who has been contacted, who responded, and which cases should be handled privately first."
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {dayReviews.map((review) => (
            <div
              key={review.id}
              className="rounded-[24px] border border-slate-200/70 bg-white/90 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{review.customerName}</p>
                  <p className="mt-1 text-sm text-slate-500">{review.channel}</p>
                </div>
                <Badge value={review.followUpState} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {review.rating === 0 ? "Awaiting rating" : `${review.rating}/5 rating`}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {review.sentiment}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{review.comment}</p>
            </div>
          ))}
        </div>
      </Panel>

      <WorkspaceFooter />
    </>
  );
}
