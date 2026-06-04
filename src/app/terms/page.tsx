import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Vidyavasal CRM",
};

export default function TermsPage() {
  const updated = "4 June 2025";
  const contact = "mubashirahmed313kc@gmail.com";
  const appName = "Vidyavasal CRM";
  const domain = "crm.vidyavasal.com";

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-sm leading-7 text-gray-800">
      <h1 className="mb-2 text-3xl font-semibold">Terms of Service</h1>
      <p className="mb-10 text-gray-500">Last updated: {updated}</p>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">1. Acceptance</h2>
        <p>
          By accessing or using {appName} at {domain}, you agree to these
          Terms of Service. If you do not agree, do not use the service.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">2. Description of Service</h2>
        <p>
          {appName} is a WhatsApp CRM platform that provides a shared inbox,
          contact management, sales pipelines, broadcast messaging, and
          no-code automations via the official WhatsApp Business API.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">3. Acceptable Use</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            You must comply with{" "}
            <a
              href="https://www.whatsapp.com/legal/business-policy"
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Business Policy
            </a>{" "}
            and Meta&apos;s terms when sending messages.
          </li>
          <li>You may not use the platform to send spam or unsolicited messages.</li>
          <li>
            You are responsible for all content sent through your account.
          </li>
          <li>
            You may not attempt to reverse-engineer, resell, or sublicense the
            service without permission.
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">4. Account Responsibility</h2>
        <p>
          You are responsible for maintaining the security of your login
          credentials and WhatsApp API tokens. Notify us immediately at{" "}
          {contact} if you suspect unauthorised access.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">5. Availability</h2>
        <p>
          We aim for high availability but do not guarantee uninterrupted
          service. We are not liable for any losses arising from downtime or
          service interruptions.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">6. Termination</h2>
        <p>
          We reserve the right to suspend or terminate accounts that violate
          these terms. You may stop using the service at any time and request
          data deletion per our Privacy Policy.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">7. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, {appName} is provided
          &quot;as is&quot; without warranties of any kind. We are not liable
          for indirect, incidental, or consequential damages.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">8. Contact</h2>
        <p>
          Questions about these terms? Email{" "}
          <a href={`mailto:${contact}`} className="underline">
            {contact}
          </a>
          .
        </p>
      </section>
    </main>
  );
}
