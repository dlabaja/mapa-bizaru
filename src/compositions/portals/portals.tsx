"use client"

import {NotifyPortal} from "@/compositions/portals/notify-portal/notify-portal";
import styles from "./portals.module.scss";

export const Portals = () => {
    return <div className={styles.portals}>
        <NotifyPortal/>
    </div>
}