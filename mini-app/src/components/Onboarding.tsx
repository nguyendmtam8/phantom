import { useState } from "react";
import { IconLock, IconClock, IconPhantom, type Props as IconProps } from "./icons";
import { useT, type TKey } from "../i18n";
import type { ComponentType } from "react";

interface Step {
  Icon: ComponentType<IconProps>;
  titleKey: TKey;
  subtitleKey: TKey;
  accent: "purple" | "orange" | "green";
}

const STEPS: Step[] = [
  { Icon: IconLock, titleKey: "onboarding.e2e.title", subtitleKey: "onboarding.e2e.subtitle", accent: "purple" },
  { Icon: IconClock, titleKey: "onboarding.destruct.title", subtitleKey: "onboarding.destruct.subtitle", accent: "orange" },
  { Icon: IconPhantom, titleKey: "onboarding.no_traces.title", subtitleKey: "onboarding.no_traces.subtitle", accent: "green" },
];

interface Props {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const t = useT();

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      localStorage.setItem("phantom_onboarded", "1");
      onComplete();
    }
  };

  const handleSkip = () => {
    localStorage.setItem("phantom_onboarded", "1");
    onComplete();
  };

  const current = STEPS[step];

  return (
    <div className="onboarding">
      <div className="onboarding-content" key={step}>
        <div className="onboarding-icon-lines">
          <div className="onboarding-line" />
          <div className={`onboarding-icon onboarding-icon-${current.accent}`}>
            <current.Icon size={40} strokeWidth={1.2} />
          </div>
          <div className="onboarding-line" />
        </div>

        <h2 className="onboarding-title">{t(current.titleKey)}</h2>
        <p className="onboarding-subtitle">{t(current.subtitleKey)}</p>
      </div>

      <div className="onboarding-footer">
        <div className="onboarding-dots">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`onboarding-dot ${i === step ? "active" : ""}`}
            />
          ))}
        </div>

        <button className="btn btn-primary btn-full" onClick={handleNext}>
          {step < STEPS.length - 1 ? t("common.next") : t("common.start")}
        </button>

        {step < STEPS.length - 1 && (
          <button className="onboarding-skip" onClick={handleSkip}>
            {t("common.skip")}
          </button>
        )}
      </div>
    </div>
  );
}
