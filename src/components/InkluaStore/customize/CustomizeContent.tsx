import React, { useEffect, useMemo } from 'react'
import ActionBar from '../components/ActionBar'
import HeaderStore from '../components/HeaderStore'
import { useStoreContext } from '@/contexts/StoreContext'
import { useModalContext } from '@/contexts/ModalContext'
import Substep from './options/Substep'
import { BottleModel, BraceletModel, ProductSummary, ViewerModel } from './productViewer'
import { useAuthContext } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'
import { ProductCartItem } from '../cart/useCartItems'

export type StepData = Record<string, string | number | undefined | null>

export default function CustomizeContent() {
    const { state, product, cartDispatch, dispatch, setIsReversing, requestScreenshot3D, image } = useStoreContext()
    const { openModal } = useModalContext()
    const { user } = useAuthContext()
    function backState() {
        state.currentStep > 0
            ? dispatch({ type: 'setIndexStep', stepIndex: state.currentStep - 1 })
            : openModal({ type: "store" })
        setIsReversing(false)
    }
    function nextState() {
        state.currentStep < state.completedSteps.length - 1
            ? dispatch({ type: 'setIndexStep', stepIndex: state.currentStep + 1 })
            : addToCart(cartItem),
            setIsReversing(true)
    }
    function normalizeSelectedOptions(raw: StepData) {
        const HEX_MAP = {
            "#2E2E2E": "BLACK",
            "#FF6467": "RED",
            "#05DF72": "GREEN",
            "#51A2FF": "BLUE",
            "#FFB900": "ORANGE",
            "#8C93ED": "PURPLE"
        }

        const normalized: StepData = {}

        for (const [key, value] of Object.entries(raw)) {
            if (key === "review") continue

            if (!value) {
                normalized[key] = ""
                continue
            }

            if (key === "color") {
                normalized[key] = HEX_MAP[value] ?? value.toString().toUpperCase()
                continue
            }

            normalized[key] = value.toString().toUpperCase()
        }

        return normalized
    }
    async function addToCart(data) {
        // const screenshot = await requestScreenshot3D()

        // if (screenshot) {
        //     localStorage.setItem(`${product.id}-image`, screenshot)
        // }
        cartDispatch({ type: 'addProduct', payload: data })

        setTimeout(() => {
            openModal({ type: "store" })
            toast.success("Produto adicionado ao carrinho!")
        }, 0)
    }

    useEffect(() => {
        const currentStep = state?.completedSteps[state.currentStep]
        if (!currentStep) return

        // pega o primeiro substepId (a primeira chave do objeto)
        const firstSubstepId = Object.keys(currentStep)[0]
        if (!firstSubstepId) return

        const element = document.getElementById(firstSubstepId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }, [state.currentStep])

    const isReview = state.completedSteps.length - 1 === state.currentStep

    const cartItem: ProductCartItem | {} = useMemo(() => {
        const steps = state?.completedSteps
        if (!steps?.length) return {}

        const merged = Object.assign({}, ...steps)
        const normalized = normalizeSelectedOptions(merged)

        return {
            name: product.name.replace(/\s+/g, "").toUpperCase(),
            color: normalized.color ?? "",
            size: normalized.size ?? "BIG",
            icon: normalized.icon ?? "HEART",
            typography: normalized.typography ?? "STANDARD",
            phrase: normalized.phrase ?? "CUSTOM",
            client: user.client_profile.id
        }
    }, [state?.completedSteps, product.name, user])


    return (
        <>
            <HeaderStore title={`Inklua Store ${product.name}`} description={product.steps[state.currentStep].title} completedSteps={state.completedSteps.length} />
            <div className={`flex-1 flex gap-6 min-h-0 min-w-0 p-7 ${isReview && " items-center justify-center"}`}>
                <div className={`flex flex-col gap-6 ${isReview ? "w-1/2" : "flex-[2]"}`}>
                    <ViewerModel>
                        {state.idProduct === 'inklua-bottle' && <BottleModel />}
                        {state.idProduct === 'inklua-bracelet' && <BraceletModel />}
                    </ViewerModel>
                    <ProductSummary completedSteps={state.completedSteps} currentStep={state.currentStep} />
                </div>
                {!isReview && (
                    <div className="flex-[3] flex flex-col gap-8 overflow-y-auto overflow-x-visible">
                        {product.steps
                            .filter(step => step.id == state.currentStep + 1)
                            .map(step =>
                                step.substeps.map((substep, index) => (
                                    <Substep key={index} title={substep.title} options={substep.options} subStepId={substep.id} />
                                ))
                            )}

                    </div>
                )}
            </div>
            <ActionBar onBack={() => backState()} onNext={() => { nextState() }} />
        </>
    )
}
