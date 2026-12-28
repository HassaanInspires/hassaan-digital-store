import { Policy } from "@/components/Policy";
export const metadata = { title: "Privacy Policy · Hassaan Editions" };
export default function Privacy() {
  return (
    <Policy page="privacy">
      <p>
        Muhammad Hassaan Khan operates Hassaan Editions and is responsible for how
        this store uses your information. You can read our ebook and use the
        free tools without creating an account.
      </p>
      <h2>What stays on your device</h2>
      <p>
        Browser storage remembers guest favorites, cart items, reading
        preferences, your last lesson and checklist progress. Clear this site’s
        data in your browser to remove those local records. The offline workbook
        keeps your answers in memory until you reload or close it. Any report
        you save is a file on your device.
      </p>
      <h2>Hosting and accounts</h2>
      <p>
        Vercel hosts the store and Supabase provides the catalog, authentication
        and database. These services receive technical information such as IP
        addresses, request times and browser details to deliver pages, prevent
        abuse and diagnose failures.
      </p>
      <p>
        When you use an account, Supabase processes your email address and user
        identifier to authenticate you and stores your account favorites and
        ebook progress to sync them. The browser stores session information so
        you can stay signed in. Guest saves remain separate. Signing out does
        not delete your account.
      </p>
      <h2>Orders and support</h2>
      <p>
        When paid checkout opens, the reseller identified at checkout will
        process billing details, taxes, fraud checks and payments under its own
        privacy policy. We do not collect full card numbers or security codes.
        We may receive the buyer’s name, email, order reference, product, amount
        and payment or refund status to provide downloads, support and
        transaction records.
      </p>
      <p>
        If you contact us, we use your email address, message and any
        attachments to answer your request. Please remove unrelated personal
        information from screenshots. We do not sell personal information.
      </p>
      <h2>Retention and your choices</h2>
      <p>
        We keep account records while your account is active and support records
        as needed to resolve requests. Some records may need to be retained for
        tax, security or dispute obligations. Service providers may process data
        outside your country.
      </p>
      <p>
        To request access, correction or deletion of your information,{" "}
        <a href="/contact">contact us</a> from the relevant email address. We
        may need to verify your identity. Depending on local law, you may also
        have rights to object, restrict processing, receive a portable copy or
        complain to a data protection authority.
      </p>
    </Policy>
  );
}
