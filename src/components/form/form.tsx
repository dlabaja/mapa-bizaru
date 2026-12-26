import React, {ReactNode} from "react";
import styles from "./form.module.scss";

interface Props {
    onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void
    children: ReactNode
}

export const Form = (props: Props) => {
    const {onSubmit, children} = props;
    
    return <form
        className={styles.form}
        onSubmit={(e) => onSubmit(e)}
    >
        {children}
    </form>
}