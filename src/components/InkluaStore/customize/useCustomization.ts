import { ProductConfig } from "@/types/productConfig"
import { useReducer } from "react"

export type CustomizationStateType =
  {
    idProduct: string
    currentStep: number
    completedSteps: Array<Record<string, any>>
  }
export type CustomizationActionType =
  | { type: "setValue"; stepId: number; subStepId: string; value: any }
  | { type: "setIndexStep"; stepIndex: number }
  | { type: "reset"; product: ProductConfig }


// cria estado inicial a partir do JSON do produto
function createInitialState(product: ProductConfig) {
  return {
    idProduct: product.id,
    currentStep: 0,
    completedSteps: product.steps.map((step) => ({
      ...step.substeps.reduce((acc, substep) => {
        acc[substep.id] = null
        return acc
      }, {})
    }))
  }
}

function reducer(state: CustomizationStateType, action: CustomizationActionType) {
  switch (action.type) {
    case "setValue":
      return {
        ...state,
        completedSteps: state.completedSteps.map((step, index) =>
          index === action.stepId
            ? { ...step, [action.subStepId]: action.value }
            : step
        )
      }
    case "setIndexStep":
      return {
        ...state,
        currentStep: action.stepIndex
      }
    case "reset":
      return createInitialState(action.product)
    default:
      return state
  }
}


// Hook para usar com persistência no localStorage
export function useCustomization(product: ProductConfig) {
  const [state, dispatch] = useReducer(reducer, product, (prod) => createInitialState(prod))
  return [state, dispatch] as const
}
