import styles from "./checkbox.module.scss";

interface Props {
    checked: boolean
    onCheck: (checked: boolean) => void
    label: string
}

export const Checkbox = (props: Props) => {
    const {checked, onCheck, label} = props;

    return <label className={styles.container}>
        <input
            type={"checkbox"}
            className={styles.checkbox}
            checked={checked}
            onChange={(e) => onCheck(e.currentTarget.checked)}
        />
        {label}
    </label>
}