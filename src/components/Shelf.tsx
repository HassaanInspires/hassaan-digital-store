"use client";
import { useSession } from "./Session";
import { Poster } from "./Shop";
import { items } from "@/lib/items";
export function Shelf({
  view,
  active,
}: {
  view: "cart" | "favorites" | "library";
  active: string[];
}) {
  const { ready, user, cart, saved, idx } = useSession();
  const library = view === "library",
    bag = view === "cart",
    group = bag ? cart : saved;
  const rows = items.filter(
    (x) =>
      active.includes(x.href) &&
      (library ? !x.price : group.list.includes(x.href)),
  );
  return (
    <main className="paper copy">
      <small>HASSAAN EDITIONS / {view.toUpperCase()}</small>
      <h1>{library ? "My library" : bag ? "Your cart" : "Favorites"}</h1>
      {library ? (
        <p>
          Free resources and your reading position.{" "}
          <a href="/orders">Orders and downloads</a>
        </p>
      ) : bag ? (
        <p>Single-user licenses · USD · Test checkout only</p>
      ) : (
        <p>
          {user
            ? "Saved to your account."
            : "Saved in this browser. Clearing site data removes these favorites."}
        </p>
      )}
      {!ready ? (
        <p>Loading…</p>
      ) : !rows.length ? (
        <p>
          {bag
            ? "Your cart is empty."
            : "Save products using the heart on each cover."}
        </p>
      ) : (
        rows.map((x) => (
          <div className="shelf" key={x.href}>
            <Poster id={items.indexOf(x)} />
            <div>
              <strong>
                <a href={x.href}>{x.title}</a>
              </strong>
              <span>
                {library && x.href === "/read"
                  ? "Continue at lesson " + (idx + 1) + " of 6"
                  : x.format}{" "}
                · {x.price ? "$" + x.price : "Free"}
              </span>
            </div>
            {!library && (
              <button className="hk-pill" onClick={() => group.change(x.href)}>
                Remove
              </button>
            )}
          </div>
        ))
      )}
      {bag && rows.length > 0 && (
        <p>
          <strong>Subtotal · $9 USD</strong>
        </p>
      )}
      <nav>
        {bag && rows.length > 0 && (
          <a className="hk-dark" href="/review">
            Review order →
          </a>
        )}
        <a href="/catalog">Explore the shop</a>
        <a href="/account">Account</a>
        {library && <a href="/favorites">Favorites</a>}
      </nav>
    </main>
  );
}
