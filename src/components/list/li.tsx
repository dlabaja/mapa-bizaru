import {ReactNode} from "preact/compat";

interface Props {
    children: ReactNode
}

export function Li(props: Props) {
    const {children} = props;

    return <li>{children}</li>
}
