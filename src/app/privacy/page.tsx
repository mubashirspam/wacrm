import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Vidyavasal CRM",
};

export default function PrivacyPage() {
  const updated = "4 June 2025";
  const contact = "mubashirahmed313kc@gmail.com";
  const appName = "Vidyavasal CRM";
  const domain = "crm.vidyavasal.com";

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-sm leading-7 text-gray-800">
      <h1 className="mb-2 text-3xl font-semibold">Privacy Policy</h1>
      <p className="mb-10 text-gray-500">Last updated: {updated}</p>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">1. Overview</h2>
        <p>
          {appName} (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) operates the CRM platform
          available at {domain}. This policy explains what data we collect, how
          we use it, and your rights over it.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">2. Data We Collect</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Account data</strong> — email address and name provided at
            sign-up.
          </li>
          <li>
            <strong>Contact data</strong> — phone numbers, names, and tags you
            add to the contacts module.
          </li>
          <li>
            <strong>Message data</strong> — WhatsApp messages sent and received
            through the shared inbox via the WhatsApp Business API.
          </li>
          <li>
            <strong>Usage data</strong> — actions within the app (pipeline
            updates, broadcast sends, automation runs) stored for audit and
            activity feeds.
          </li>
          <li>
            <strong>WhatsApp credentials</strong> — your WhatsApp Business API
            access token, stored encrypted (AES-256-GCM) at rest.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">3. How We Use Your Data</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>To operate and deliver the CRM service to your team.</li>
          <li>
            To send and receive WhatsApp messages on your behalf via the Meta
            Cloud API.
          </li>
          <li>To display analytics and activity feeds within your account.</li>
          <li>
            We do <strong>not</strong> sell or share your data with third
            parties for marketing.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">4. Data Storage</h2>
        <p>
          All data is stored in a Supabase (PostgreSQL) database with
          row-level security enabled. Data is hosted on infrastructure provided
          by Supabase and is not shared across accounts.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">5. Third-Party Services</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Meta / WhatsApp Business API</strong> — messages are
            transmitted via Meta&apos;s Cloud API. Meta&apos;s own privacy
            policy applies to message delivery.
          </li>
          <li>
            <strong>Supabase</strong> — database and authentication provider.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">6. Data Deletion</h2>
        <p>
          You may request deletion of your account and all associated data at
          any time by emailing {contact}. We will process the request within 30
          days.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">7. Contact</h2>
        <p>
          Questions about this policy? Email us at{" "}
          <a href={`mailto:${contact}`} className="underline">
            {contact}
          </a>
          .
        </p>
      </section>
    </main>
  );
}
