import {useState} from "react";

export function useStore<T>(factory: () => T) {
    const [store, _] = useState(factory);
    return store;
}