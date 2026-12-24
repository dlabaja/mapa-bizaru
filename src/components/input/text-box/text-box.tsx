import styles from "./text-box.module.scss"
import {FontSize, TextColor} from "@/enums/text";
import {Text} from "@/components/text/text";
import {cn} from "@/utils/style-utils";

interface Props {
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    onEnterPressed?: (value: string) => void
    focus?: boolean
    error?: string
    required?: boolean
    placeholder?: string
}

export function TextBox(props: Props) {
    const {placeholder, value, defaultValue, onValueChange, onEnterPressed, focus, required, error} = props;

    return <div className={styles.container}>
        <input
            placeholder={placeholder}
            className={cn(styles.textBox, error && styles.error)}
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
        {error && <Text fontSize={FontSize.XS_16} textColor={TextColor.RED}>
            {error}
        </Text>}
    </div>
}