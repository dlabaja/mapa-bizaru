import styles from "./text-area.module.scss"

interface Props {
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    focus?: boolean
    required?: boolean
    placeholder?: string
}

export function TextArea(props: Props) {
    const {placeholder, value, defaultValue, onValueChange, focus, required} = props;

    return <textarea
        placeholder={placeholder}
        className={styles.textArea}
        value={value}
        required={required}
        autoFocus={focus}
        defaultValue={defaultValue}
        onChange={(e) => onValueChange && onValueChange(e.currentTarget.value)}
    />
}