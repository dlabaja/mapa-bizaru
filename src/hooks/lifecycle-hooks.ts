import {useEffect} from "react";

/* call once after rendered to the DOM */
export const useMount = (effect: () => void) => {
    useEffect(effect, [])
}

/* call after unmount from the DOM */
export const useUnmount = (effect: () => void) => {
    useEffect(() => {
        return effect;
    }, [])
}