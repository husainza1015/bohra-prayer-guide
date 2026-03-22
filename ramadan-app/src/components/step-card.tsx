import type { Step } from "@/data/nights";
import { AudioPlayer } from "./audio-player";

interface StepCardProps {
  step: Step;
  stepNumber: number;
  totalSteps: number;
  nightSlug?: string;
  initialAudioTime?: number;
}

export function StepCard({
  step,
  stepNumber,
  totalSteps,
  nightSlug,
  initialAudioTime,
}: StepCardProps) {
  return (
    <div className="flex animate-in fade-in duration-300 flex-col gap-5">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e07800]/15 text-xs font-medium text-[#e07800]">
          {stepNumber}
        </span>
        <span>
          Step {stepNumber} of {totalSteps}
        </span>
      </div>

      <h2 className="text-xl font-semibold text-foreground">{step.title}</h2>

      <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
        {step.instruction}
      </p>

      {step.arabic && (
        <div className="rounded-lg border border-[#00254b]/15 bg-[#00254b]/5 px-6 py-5">
          <p
            className="text-center font-serif text-xl leading-loose text-[#00254b]"
            style={{ fontFamily: "var(--font-amiri), serif" }}
            lang="ar"
            dir="auto"
          >
            {step.arabic}
          </p>
        </div>
      )}

      {step.audioSrc && step.audioType && (
        <AudioPlayer
          src={step.audioSrc}
          type={step.audioType}
          nightSlug={nightSlug}
          stepIndex={stepNumber - 1}
          initialTime={initialAudioTime}
        />
      )}
    </div>
  );
}
