import styles from "./text-box.module.scss"

interface Props {
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    onEnterPressed?: (value: string) => void
    focus?: boolean
    required?: boolean
    placeholder?: string
}

export function TextBox(props: Props) {
    const {placeholder, value, defaultValue, onValueChange, onEnterPressed, focus, required} = props;

    return <input
        placeholder={placeholder}
        className={styles.textBox}
        type={"text"}
        value={value}
        autoFocus={focus}
        required={required}
        defaultValue={defaultValue}
        onChange={(e) => onValueChange && onValueChange(e.currentTarget.value)}
        onKeyDown={(e) => {
            if (onEnterPressed && e.key == "Enter") {
                onEnterPressed(e.currentTarget.value);
            }
        }}
    />
}