'use client'
import { getLocalStorage, setLocalStorage } from "@/utils/storage"
import { useEffect, useReducer } from "react"

export enum ProductName {
    INKLUABOTTLE = "INKLUABOTTLE",
    INKLUABRACELET = "INKLUABRACELET",
}

export enum ProductColor {
    RED = "RED",
    GREEN = "GREEN",
    ORANGE = "ORANGE",
    BLUE = "BLUE",
    PURPLE = "PURPLE",
    BLACK = "BLACK",
}

export enum ProductSize {
    SMALL = "SMALL",
    MEDIUM = "MEDIUM",
    BIG = "BIG",
}

export enum ProductIcon {
    BAN = "NOICON",
    EAR = "EAR",
    EYE = "EYE",
    MESSAGECIRCLE = "MESSAGECIRCLE",
    BRAIN = "BRAIN",
    WHEELCHAIR = "WHEELCHAIR",
    STAR = "STAR",
    GAMEPAD = "GAMEPAD",
    DIAMOND = "DIAMOND",
    HEART = "HEART",
    MUSIC = "MUSIC",
    ACCESSIBILITY = "ACCESSIBILITY",
}

export enum ProductTypography {
    STANDARD = "STANDARD",
    BRAILLE = "BRAILLE",
    PIXELATED = "PIXELATED",
}

export enum ProductPhrase {
    NOPHRASE = "NOPHRASE",
    CUSTOM = "CUSTOM",
    F1 = "F1",
    F2 = "F2",
    F3 = "F3",
}
export interface ProductCartItem {
    name: ProductName
    color: ProductColor
    size: ProductSize
    icon: ProductIcon
    typography: ProductTypography
    phrase: ProductPhrase
}
export type Cart = ProductCartItem[]

export type CartActionType =
    | { type: "addProduct", payload: ProductCartItem }
    | { type: "removeProduct", name: string }
    | { type: "clearCart" }
    | { type: "" }

function reducer(state: Cart = [], action: CartActionType): Cart {
    console.log("====================state=============");
    console.log(state);    
    console.log("====================action=============");
    console.log(action);
    
    
    switch (action.type) {
        case "addProduct":
            return state.some(product => product.name === action.payload.name)
                ? state.map(product => product.name === action.payload.name ? action.payload : product)
                : [...state, action.payload]

        case "removeProduct":
            return state.filter(item => item.name !== action.name)

        case "clearCart":
            return []
        default:
            return state
    }
}

export function useCartItems() {
    const initializer = () => {
        const saved = getLocalStorage("storeCart")
        return saved || []
    }
    const [state, dispatch] = useReducer(reducer, [], initializer)

    // salva automaticamente no localStorage
    useEffect(() => {
        setLocalStorage("storeCart", state)
    }, [state])

    return [state, dispatch] as const
}