import styles from "./avatar.module.scss";
import {Link} from "@/components/link/link";
import {useService} from "@/hooks/container-hooks";

interface Props {
    username: string
    src: string
    radius: number
}

export const Avatar = (props: Props) => {
    const {username, src, radius} = props;
    const routerService = useService("routerService");

    return <div className={styles.container} style={{width: radius, height: radius}}>
        <Link route={routerService.profilePath(username)}>
            <img src={src} alt={"Avatar"} width={radius} height={radius} className={styles.image}/>
        </Link>
    </div>
}