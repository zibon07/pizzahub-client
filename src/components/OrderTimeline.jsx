import { formatDateTime, formatDeliveryDate } from "@/lib/format";

function buildSteps(order) {
    const placed = { label: "Order placed", time: order.createdAt, state: "done" };

    switch (order.status) {
        case "accepted":
            return [
                placed,
                { label: "Accepted by the restaurant", time: order.reviewedAt, state: "done" },
                { label: `Delivery on ${formatDeliveryDate(order.deliveryDate)}`, state: "current" },
            ];
        case "rejected":
            return [placed, { label: "Rejected by the restaurant", time: order.reviewedAt, state: "failed" }];
        case "cancelled":
            return [placed, { label: "Cancelled by you", time: order.cancelledAt, state: "failed" }];
        default:
            return [
                placed,
                { label: "Waiting for the restaurant", note: "They'll accept or reject it soon.", state: "current" },
                { label: "Accepted", state: "upcoming" },
            ];
    }
}

const dot = {
    done: "bg-basil text-cream",
    current: "bg-tomato text-cream animate-pulse",
    failed: "bg-tomato text-cream",
    upcoming: "border-2 border-crust/20 text-crust/40",
};
const icon = { done: "✓", current: "•", failed: "✕", upcoming: "" };

export default function OrderTimeline({ order }) {
    const steps = buildSteps(order);

    return (
        <ol className="mt-3">
            {steps.map((step, i) => (
                <li key={step.label} className="relative flex gap-3 pb-6 last:pb-0">
                    {i < steps.length - 1 && <span className="absolute bottom-0 left-[11px] top-6 w-0.5 bg-crust/15" />}
                    <span className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${dot[step.state]}`}>
                        {icon[step.state]}
                    </span>
                    <div>
                        <p className={`text-sm font-semibold ${step.state === "upcoming" ? "text-crust/50" : ""}`}>{step.label}</p>
                        {step.time && <p className="text-xs text-crust/60">{formatDateTime(step.time)}</p>}
                        {step.note && <p className="text-xs text-crust/60">{step.note}</p>}
                    </div>
                </li>
            ))}
        </ol>
    );
}