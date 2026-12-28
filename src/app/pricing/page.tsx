import { ArrowUpRight, Check } from "lucide-react";
import { getItems } from "@/lib/shop";
import { Poster } from "@/components/Shop";
import { items } from "@/lib/items";
export const metadata = {
  title: "Pricing · Hassaan Editions",
  description:
    "Compare the free resources and the $9 Agent Reliability Lab workbook.",
};
export default async function Pricing() {
  const products = await getItems();
  const lab = products.find((x) => x.href === "/agent-lab");
  return (
    <main className="hk-wrap priceSheet">
      <small>HASSAAN EDITIONS / PRICING</small>
      <h1>Pricing</h1>
      <p>
        Start with the free resources. The full workbook will be available for a
        single payment, with no subscription.
      </p>
      {lab && (
        <section className="priceFeature">
          <Poster id={0} />
          <div>
            <small>INTERACTIVE WORKBOOK · COMING SOON</small>
            <h2>{lab.title}</h2>
            <p>
              <b>${lab.price} USD</b> · One person · One payment
            </p>
            <ul>
              {[
                "12 scenarios with explanations and pass conditions",
                "Downloadable score report and CSV evaluation matrix",
                "Offline ZIP with instructions and an HTML workbook",
              ].map((t) => (
                <li key={t}>
                  <Check size={18} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <p>
              Requires a ZIP extractor and a browser with JavaScript. Try the
              sample on your device before buying.
            </p>
            <div className="flex flex-wrap gap-5 items-center">
              <a href="/agent-lab-sample.html" className="hk-dark">
                Try two free cases <ArrowUpRight size={17} />
              </a>
              <a className="underline" href="/agent-lab">
                Workbook details
              </a>
            </div>
          </div>
        </section>
      )}
      <h2>Free resources</h2>
      <div className="freePrices">
        {products
          .filter((x) => !x.price)
          .map((x) => (
            <a key={x.slug} href={x.href}>
              <Poster id={items.findIndex((i) => i.slug === x.slug)} />
              <strong>
                {x.title} <ArrowUpRight size={18} />
              </strong>
              <span>Free · {x.format}</span>
            </a>
          ))}
      </div>
      <div className="priceNote">
        <h2>Before you buy</h2>
        <p>
          Paid sales open after checkout is ready. You can try the free resources today.
          At checkout, you will see the final total, including any applicable taxes,
          before you pay. Digital
          files are delivered electronically after payment confirmation.
        </p>
        <nav>
          <a href="/license">Personal license</a>
          <a href="/terms">Terms of Service</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/refunds">Refund Policy</a>
          <a href="/contact">Contact support</a>
        </nav>
      </div>
    </main>
  );
}
