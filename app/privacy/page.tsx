import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Mickleham Kebab & Grill",
  description: "How Mickleham Kebab & Grill collects and uses your personal information.",
};

const sections: LegalSection[] = [
  {
    heading: "Information we collect",
    body: (
      <>
        <p>When you use our website, we may collect:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Account details, such as your name and email address</li>
          <li>Contact details, such as your phone number</li>
          <li>Order details, including items ordered, notes and pickup time</li>
          <li>Reservation details, such as date, time and party size</li>
        </ul>
        <p>
          Card payments are handled by Stripe. We do not receive or store your
          full card details.
        </p>
      </>
    ),
  },
  {
    heading: "How we use your information",
    body: (
      <ul className="list-disc space-y-1 pl-5">
        <li>To prepare and hand over your orders</li>
        <li>To manage your table reservations</li>
        <li>To contact you about your order or booking</li>
        <li>To manage your account and show your order history</li>
        <li>To improve our menu and service</li>
      </ul>
    ),
  },
  {
    heading: "Sharing your information",
    body: (
      <>
        <p>
          We do not sell your personal information. We only share it with
          service providers that help us run the website, such as:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Stripe — payment processing</li>
          <li>Supabase — account login and data storage</li>
        </ul>
        <p>
          These providers may store data outside Australia. We may also
          disclose information where required by law.
        </p>
      </>
    ),
  },
  {
    heading: "Cookies",
    body: (
      <p>
        We use cookies to keep you signed in to your account. You can clear
        cookies in your browser settings, but you may need to sign in again
        and some features of the website may not work without them.
      </p>
    ),
  },
  {
    heading: "Storage and security",
    body: (
      <p>
        We take reasonable steps to protect your information from misuse, loss
        and unauthorised access. We keep your information only for as long as
        we need it for the purposes above or as required by law.
      </p>
    ),
  },
  {
    heading: "Access and correction",
    body: (
      <p>
        You can ask to access, correct or delete the personal information we
        hold about you by contacting us using the details below. If you have a
        privacy concern, please contact us first and we will do our best to
        resolve it.
      </p>
    ),
  },
  {
    heading: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. The latest version will
        always be available on this page.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="23 November 2026"
      intro={
        <p>
          Mickleham Kebab &amp; Grill respects your privacy. This policy
          explains what information we collect through this website and how we
          use it.
        </p>
      }
      sections={sections}
    />
  );
}
