import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
const policies = [
  ["terms", "Terms of Service"],
  ["privacy", "Privacy Policy"],
  ["refunds", "Refund Policy"],
  ["license", "License"],
];
export function Policy({
  page,
  children,
}: {
  page: string;
  children: React.ReactNode;
}) {
  return (
    <main className="paper copy policy">
      <Link href="/catalog" className="backLink">
        <ArrowLeft size={17} /> Back to shop
      </Link>
      <nav aria-label="Store policies">
        {policies.map(([path, name]) => (
          <Link
            key={path}
            aria-current={page === path ? "page" : undefined}
            href={"/" + path}
          >
            {name}
          </Link>
        ))}
      </nav>
      <h1>{policies.find((p) => p[0] === page)?.[1]}</h1>
      <small>Hassaan Editions · Updated 28 December 2026</small>
      {children}
      <aside className="supportCard">
        <b>Questions about this policy?</b>
        <p>
          Contact Muhammad Hassaan Khan, the sole proprietor of Hassaan Editions,
          in Pakistan.
        </p>
        <a href="mailto:support@muhammadhassaankhan.com">
          <Mail size={17} aria-hidden />
          support@muhammadhassaankhan.com
        </a>
      </aside>
    </main>
  );
}
