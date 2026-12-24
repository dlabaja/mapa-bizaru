import styles from "./text-area.module.scss"
import {Text} from "@/components/text/text";
import {FontSize, TextColor} from "@/enums/text";
import {cn} from "@/utils/style-utils";

interface Props {
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    focus?: boolean
    required?: boolean
    error?: string
    placeholder?: string
}

export function TextArea(props: Props) {
    const {placeholder, value, defaultValue, onValueChange, focus, required, error} = props;

    return <div className={styles.container}>
        <textarea
            placeholder={placeholder}
            className={cn(styles.textArea, error && styles.error)}
            value={value}
            required={required}
            autoFocus={focus}
            defaultValue={defaultValue}
            onChange={(e) => onValueChange && onValueChange(e.currentTarget.value)}
        />
        {error && <Text fontSize={FontSize.XS_16} textColor={TextColor.RED}>
            {error}
        </Text>}
    </div>
}