import styles from "./checkbox.module.scss";

interface Props {
    checked: boolean
    onCheck: (checked: boolean) => void
    label: string
    required?: boolean
}

export const Checkbox = (props: Props) => {
    const {checked, onCheck, label, required} = props;

    return <label className={styles.container}>
        <input
            type={"checkbox"}
            className={styles.checkbox}
            checked={checked}
            required={required}
            onChange={(e) => onCheck(e.currentTarget.checked)}
        />
        {label}
    </label>
}