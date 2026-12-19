import { daysText, type Company } from "@/lib/companies";
import { BenefitCard } from "./BenefitCard";

/** The three benefit cards for a company. */
type CompanyBenefitsProps = { company: Company; className?: string };

export function CompanyBenefits({ company, className = "" }: CompanyBenefitsProps) {
  const { donationMatch, volunteerMatch, volunteerTimeOff } = company;
  return (
    <div className={`flex flex-col gap-3 ${className}`.trim()}>
      <BenefitCard
        title="Donation matching"
        status={donationMatch.status}
        details={[
          { label: "Match ratio", value: donationMatch.ratio },
          { label: "Annual max", value: donationMatch.annualMax },
        ]}
      />
      <BenefitCard
        title="Volunteer matching"
        status={volunteerMatch.status}
        details={[
          { label: "Grant per hour", value: volunteerMatch.grantPerHour },
          { label: "Annual max", value: volunteerMatch.annualMax },
        ]}
      />
      <BenefitCard
        title="Volunteer time off"
        status={volunteerTimeOff.status}
        details={[
          {
            label: "Paid time",
            value: volunteerTimeOff.paidTime && daysText(volunteerTimeOff.paidTime),
          },
        ]}
      />
    </div>
  );
}
