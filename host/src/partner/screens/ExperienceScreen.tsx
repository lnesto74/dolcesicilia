"use client";

import { ExperienceHero } from "../experience/ExperienceHero";
import { ExperienceStep, ExperienceStepList } from "../experience/ExperienceStep";
import { TrustBenefits } from "../experience/TrustBenefits";
import { experienceSteps } from "../experience/steps";
import { PartnerShell } from "../PartnerShell";

export function ExperienceScreen() {
  return (
    <PartnerShell>
      <ExperienceHero />
      <ExperienceStepList>
        {experienceSteps.map((step, index) => (
          <ExperienceStep key={step.number} step={step} reverse={index % 2 === 1} />
        ))}
      </ExperienceStepList>
      <div className="mt-6">
        <TrustBenefits />
      </div>
    </PartnerShell>
  );
}
