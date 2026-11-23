import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Mickleham Kebab & Grill",
  description: "Terms and conditions for ordering and booking with Mickleham Kebab & Grill.",
};

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    body: (
      <p>
        These terms apply when you use this website to browse our menu, place
        an order for pickup, or make a table reservation with Mickleham Kebab
        &amp; Grill. By using the website you agree to these terms.
      </p>
    ),
  },
  {
    heading: "Orders",
    body: (
      <>
        <p>
          Online orders can only be placed during our trading hours. An order
          is confirmed once payment has been completed and you see the order
          confirmation page.
        </p>
        <p>
          Menu items, prices and availability may change without notice. If an
          item you ordered is unavailable, we will contact you to offer a
          replacement or a refund for that item.
        </p>
      </>
    ),
  },
  {
    heading: "Prices and payment",
    body: (
      <>
        <p>
          All prices are in Australian dollars (AUD) and include GST where
          applicable. Promo codes must be valid at the time of ordering and
          cannot be exchanged for cash.
        </p>
        <p>
          Payments are processed securely by Stripe. We do not store your card
          details on our systems.
        </p>
      </>
    ),
  },
  {
    heading: "Pickup",
    body: (
      <p>
        Orders are for pickup from 2/9-33 Errol Bvd, Mickleham, VIC 3064.
        Preparation times shown are estimates and may be longer during busy
        periods. Please collect your order promptly — we cannot guarantee food
        quality for orders collected late.
      </p>
    ),
  },
  {
    heading: "Cancellations and refunds",
    body: (
      <p>
        If you need to cancel or change an order, please call us as soon as
        possible. Once preparation has started, we may not be able to cancel
        the order. If there is a problem with your order, contact us and we
        will work with you to fix it. Nothing in these terms limits your rights
        under the Australian Consumer Law.
      </p>
    ),
  },
  {
    heading: "Reservations",
    body: (
      <p>
        Table reservations are subject to availability. Please let us know if
        you are running late or need to cancel. We may release a table if your
        party has not arrived within a reasonable time of the booking.
      </p>
    ),
  },
  {
    heading: "Allergies and dietary requirements",
    body: (
      <p>
        Our food is prepared in a kitchen that handles common allergens,
        including gluten, dairy, eggs, nuts, sesame and soy. We cannot
        guarantee that any item is free from allergens. If you have an
        allergy, please call us before ordering. See our{" "}
        <Link href="/store-info" className="font-semibold text-[#C2410C] hover:underline">
          store information
        </Link>{" "}
        page for more details.
      </p>
    ),
  },
  {
    heading: "Accounts",
    body: (
      <p>
        You are responsible for keeping your account login details secure and
        for activity under your account. Please provide accurate contact
        details so we can reach you about your order or booking.
      </p>
    ),
  },
  {
    heading: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The latest version will
        always be available on this page.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      lastUpdated="23 November 2026"
      intro={
        <p>
          Thanks for choosing Mickleham Kebab &amp; Grill. Please read these
          terms before placing an order or making a booking on our website.
        </p>
      }
      sections={sections}
    />
  );
}
