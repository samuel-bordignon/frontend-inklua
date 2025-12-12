import { SummaryIten } from "./SummaryIten"


interface ProductSummaryProps {
  currentStep: number
  completedSteps: Array<Record<string, any>>
}

export function ProductSummary({ currentStep, completedSteps }: ProductSummaryProps) {
  const isReview = Object.keys(completedSteps[currentStep] || {}).includes("review")

  // Caso esteja em "review", renderiza todos os steps
  const stepsToRender = isReview
    ? completedSteps
    : [completedSteps[currentStep]]

  return (
    <div className="text-gray-700 text-lg font-medium grid gap-4">
      {stepsToRender.map((step, i) =>
        <div key={i}>
          {Object.entries(step).map(([substepId, value]) => (
            substepId !== "review" && (
              <SummaryIten
                key={substepId}
                id={substepId}
                value={value}
              />
            )
          ))}
        </div>
      )}
    </div>
  )
}
