import styles from "./text-box.module.scss"

interface Props {
    name: string
    placeholder?: string
}

export function TextBox(props: Props) {
    const {name, placeholder} = props;

    return <input
        name={name}
        id={name}
        placeholder={placeholder}
        className={styles.textBox}
        type={"text"}
    />
}