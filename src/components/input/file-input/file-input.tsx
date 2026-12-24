import styles from "./file-input.module.scss";

interface Props {
    text: string
    multiple?: string
    acceptString?: string
    required?: boolean
    onChange: (file: File[]) => void;
}

export const FileInput = (props: Props) => {
    const {multiple, acceptString, text, required, onChange} = props;

    return <label className={styles.container}>
        {text}:
        <input
            type={"file"}
            multiple={!!multiple}
            accept={acceptString}
            required={required}
            onChange={(e) => onChange(Array.from(e.target.files ?? []))}
        />
    </label>
}