import React, { useRef, useEffect, useState } from 'react'
import { useStoreContext } from '@/contexts/StoreContext'

export default function WizardProgress({ completedSteps = 0 }: { completedSteps?: number }) {
  const { state, isReversing } = useStoreContext()

  return (
    <div className="flex items-center ml-auto">
      {Array.from({ length: completedSteps }, (_, index) => {
        const step = index + 1
        const circleFilled = step <= state.currentStep + 1
        const barFilled = step + 1 <= state.currentStep + 1

        return (
          <React.Fragment key={index}>
            <div
              className="relative w-8 h-8 rounded-full overflow-hidden flex items-center justify-center"
              aria-current={circleFilled}
            >
              {/* base (laranja) */}
              <div className="absolute inset-0 bg-[#F6B441]" />

              {/* preenchimento branco */}
              <div
                className="absolute top-0 bottom-0 left-0 bg-white transition-[width] ease-in-out"
                style={{
                  width: circleFilled ? '100%' : '0%',
                  transitionDuration: '400ms',
                  transitionDelay: isReversing
                    ? circleFilled
                      ? '300ms' // se está voltando e o círculo ainda está ativo → sem delay
                      : '0ms' // se está desaparecendo → pequeno atraso
                    : barFilled
                      ? '300ms' // indo pra frente → mesmo delay original
                      : '0ms',
                }}
              />

              {/* número */}
              <div
                className={`relative z-10 font-medium ${circleFilled ? 'text-laranja-principal-500' : 'text-white'}`}
                style={{
                  transitionDuration: '400ms',
                  transitionDelay: isReversing
                    ? circleFilled
                      ? '300ms' // se está voltando e o círculo ainda está ativo → sem delay
                      : '0ms' // se está desaparecendo → pequeno atraso
                    : barFilled
                      ? '300ms' // indo pra frente → mesmo delay original
                      : '0ms',
                }}>
                {step}
              </div>
            </div>

            {/* barras entre círculos */}
            {step < completedSteps && (
              <div className="h-1 w-20 flex-1 relative rounded overflow-hidden mx-2">
                {/* base (laranja) */}
                <div className="absolute inset-0 bg-[#F6B441]" />

                {/* preenchimento branco (animação esquerda→direita) */}
                <div
                  className="absolute left-0 top-0 bottom-0 bg-white transform origin-left"
                  style={{
                    transform: barFilled ? 'scaleX(1)' : 'scaleX(0)',
                    transition: 'transform 400ms ease-in-out',
                    transitionDelay: isReversing
                      ? barFilled
                        ? '0ms'
                        : '300ms'
                      : circleFilled
                        ? '300ms'
                        : '0ms',
                    width: '100%',
                  }}
                />
              </div>
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}
