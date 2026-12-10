import { TransitionLink } from "@/components/transitions/transition-link";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: React.ReactNode;
  crumbs: Crumb[];
}

export function PageHeader({ title, crumbs }: PageHeaderProps) {
  return (
    <div className="bg-forest border-b border-ivory/8">
      <div className="container-site py-10 md:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-4" aria-label="Breadcrumb">
          {crumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <span className="text-ivory/20 text-[11px]">/</span>}
              {crumb.href ? (
                <TransitionLink
                  href={crumb.href}
                  className="text-[11px] font-medium text-ivory/35 hover:text-ivory/60 transition-colors tracking-wide uppercase"
                >
                  {crumb.label}
                </TransitionLink>
              ) : (
                <span className="text-[11px] font-medium text-brass/70 tracking-wide uppercase">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        {/* Title */}
        <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] text-ivory leading-[1.0] tracking-[-0.025em]">
          {title}
        </h1>
      </div>
    </div>
  );
}
