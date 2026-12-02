import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/common/social-icons";
import { siteConfig } from "@/lib/site-config";
import { routes } from "@/lib/routes";

const helpLinks = [
  { label: "My orders", href: routes.orders },
  { label: "Shipping policy", href: routes.shipping },
  { label: "Returns & refunds", href: routes.returns },
  { label: "Contact us", href: routes.contact },
];

const socials = [
  { label: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
  { label: "X", href: siteConfig.social.x, Icon: XIcon },
  { label: "YouTube", href: siteConfig.social.youtube, Icon: YoutubeIcon },
];

export function StoreFooter({ categories = [] }) {
  return (
    <footer className="mt-20 border-t bg-muted/40">
      <div className="mx-auto w-full max-w-7xl grid gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href={routes.home} className="text-xl font-semibold tracking-tight">
            {siteConfig.name}
          </Link>
          <p className="max-w-xs text-sm text-muted-foreground">{siteConfig.tagline}</p>
          <ul className="flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title="Shop">
          <FooterLink href={routes.products}>All products</FooterLink>
          {categories.slice(0, 6).map((c) => (
            <FooterLink key={c.slug} href={routes.category(c.slug)}>
              {c.name}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Help">
          {helpLinks.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact">
          <li className="flex gap-2.5">
            <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <span>{siteConfig.contact.address}</span>
          </li>
          <li>
            <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="flex gap-2.5 hover:text-primary">
              <Phone className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              {siteConfig.contact.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${siteConfig.contact.email}`} className="flex gap-2.5 hover:text-primary">
              <Mail className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              {siteConfig.contact.email}
            </a>
          </li>
        </FooterColumn>
      </div>

      <Separator />
      <div className="mx-auto w-full max-w-7xl flex flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row">
        <p>
          © <CopyrightYear /> {siteConfig.name}. All rights reserved.
        </p>
        <p>Secure payments · Cash on delivery · Easy returns</p>
      </div>
    </footer>
  );
}

// Reading the clock while prerendering is not allowed with Cache Components,
// so the year is computed inside a cached component and refreshed daily.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold">{title}</h3>
      <ul className="space-y-2.5 text-sm text-muted-foreground">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-primary">
        {children}
      </Link>
    </li>
  );
}
