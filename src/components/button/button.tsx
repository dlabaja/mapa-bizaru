import styles from "./button.module.scss"
import React, {ReactNode, useRef} from "react";
import {ButtonType} from "@/enums/button-type";
import {cn} from "@/utils/style-utils";

interface Props {
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
    type: ButtonType
    fullWidth?: boolean
    command?: string
    commandFor?: string
    fileOpener?: boolean
    acceptString?: string
    submit?: boolean
    disabled?: boolean
    onFileChoose?: (file: File) => void
    children: ReactNode
}

export function Button(props: Props) {
    const {onClick, type, children, fullWidth, command, commandFor, fileOpener, acceptString,
        onFileChoose, submit, disabled} = props;
    const inputRef = useRef<HTMLInputElement>(null);

    const getType = (type: ButtonType) => {
        switch (type) {
            case ButtonType.NORMAL:
                return styles.normal;
            case ButtonType.TRANSPARENT:
                return styles.transparent;
            case ButtonType.ICON:
                return styles.icon
        }
    }

    return <>
        <button
            className={cn(
                styles.button,
                getType(type),
                fullWidth && styles.fullWidth)}
            onClick={(e) => {
                if (onClick) {
                    onClick(e)
                }
                inputRef.current?.click();
            }}
            command={command}
            commandfor={commandFor}
            type={submit ? "submit" : "button"}
            disabled={disabled}
        >
            {children}
        </button>
        {fileOpener &&
            <input
                ref={inputRef}
                type={"file"}
                accept={acceptString}
                onChange={(e) => 
                    onFileChoose && e.target.files && onFileChoose(e.target.files[0])}
                hidden
            />
        }
    </>
}