import {StaticImageData} from "next/image";
import styles from "./footer.module.scss";
import {Link} from "@/components/link/link";
import {Image} from "@/components/image/image";

interface Props {
    image: StaticImageData
    link: string
    title: string
}

export function FooterIcon(props: Props) {
    const {image, link, title} = props;

    return <div className={styles.icon} title={title}>
        <Link route={link}>
            <Image image={image} alt={"icon"}/>
        </Link>
    </div>
}