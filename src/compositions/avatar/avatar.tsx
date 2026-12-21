import styles from "./avatar.module.scss";

interface Props {
    src: string
    radius: number
}

export const Avatar = (props: Props) => {
    const {src, radius} = props;

    return <div className={styles.container} style={{width: radius, height: radius}}>
        <img src={src} alt={"Avatar"} width={radius} height={radius} className={styles.image}/>
    </div>
}