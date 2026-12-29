import styles from "./image.module.scss";
import {CSSProperties} from "react";
import ImageNext from "next/image";
import {StaticImport} from "next/dist/shared/lib/get-img-props";

interface Props {
    src: StaticImport|string
    alt: string
    width?: number
    height?: number
    style?: CSSProperties
}

export function Image(props: Props) {
    const {src, alt, width, height, style} = props;

    return <ImageNext 
        src={src} 
        alt={alt}
        width={width}
        height={height}
        style={{...style, minWidth: width, minHeight: height}}
        className={styles.image}
    />
}