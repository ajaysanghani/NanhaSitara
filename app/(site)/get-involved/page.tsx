import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { enquiryTopics, getEnquiryForm } from "@/lib/enquiry";
import { getProgramme } from "@/lib/programmes";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Join a parent circle, bring a programme to your village, school or locality, partner with us, volunteer or get in touch.",
};

type Param = string | string[] | undefined;
type Props = { searchParams: Promise<{ role?: Param; programme?: Param; topic?: Param; from?: Param }> };

const first = (value: Param) => (Array.isArray(value) ? value[0] : value);

export default async function GetInvolvedPage({ searchParams }: Props) {
  const params = await searchParams;
  const form = getEnquiryForm(first(params.role));
  const programme = getProgramme(first(params.programme) ?? "");

  const topic = first(params.topic) ?? "";
  const message = Object.hasOwn(enquiryTopics, topic) ? enquiryTopics[topic] : undefined;

  return (
    <article>
      <header className="page-head">
        <h1>Help every child shine</h1>
        <p className="lead">
          Tell us who you are and what you&apos;d like to do. We&apos;ll get back to you within a few
          working days.
        </p>
      </header>

      <EnquiryForm
        initialType={form?.type}
        initialProgramme={programme?.slug}
        initialMessage={message}
        from={first(params.from) ?? "/get-involved"}
        startedAt={Date.now()}
      />

      <p className="note">
        <Icon name="info" size={18} />{" "}
        <span>
          If a child is in danger right now, call Childline on 1098 or emergency services on 112.
          This form is not watched round the clock.
        </span>
      </p>
    </article>
  );
}
