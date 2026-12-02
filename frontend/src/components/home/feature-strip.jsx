import { Banknote, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const features = [
  { Icon: Truck, title: "Free shipping", text: `On orders over ₹${siteConfig.freeShippingThreshold}` },
  { Icon: Banknote, title: "Cash on delivery", text: "Pay when your order arrives" },
  { Icon: RotateCcw, title: "Easy returns", text: `${siteConfig.returnDays}-day hassle-free returns` },
  { Icon: ShieldCheck, title: "Secure payments", text: "UPI, cards and netbanking" },
];

export function FeatureStrip() {
  return (
    <section aria-label="Why shop with us" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {features.map(({ Icon, title, text }) => (
        <div key={title} className="flex items-center gap-3 rounded-2xl border bg-card p-4 shadow-xs">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Icon className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">{title}</p>
            <p className="text-xs text-muted-foreground">{text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
