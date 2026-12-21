import styles from "./text-box.module.scss"

interface Props {
    value?: string
    defaultValue?: string
    onValueChange: (value: string) => void
    placeholder?: string
}

export function TextBox(props: Props) {
    const {placeholder, value, defaultValue, onValueChange} = props;

    return <input
        placeholder={placeholder}
        className={styles.textBox}
        type={"text"}
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => onValueChange(e.currentTarget.value)}
    />
}