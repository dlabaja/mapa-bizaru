import {observer} from "mobx-react-lite";
import {DeviceWidth} from "@/enums/device-width";
import {ReactNode} from "react";
import styles from "./breakpoint-switch.module.scss";

interface Props {
    breakpoint: DeviceWidth
    lessThan: ReactNode
    moreThan: ReactNode
}

export const BreakpointSwitch = observer((props: Props) => {
    const {breakpoint, lessThan, moreThan} = props;
    
    function getStyle(breakpoint: DeviceWidth) {
        switch (breakpoint) {
            case DeviceWidth.MOBILE:
                return styles.mobile;
            case DeviceWidth.TABLET:
                return styles.tablet;
            case DeviceWidth.DESKTOP:
                return styles.desktop;
            case DeviceWidth.MEDIUM_DESKTOP:
                return styles.mediumDesktop;
            case DeviceWidth.BIG_DESKTOP:
                return styles.bigDesktop
        }
    }

    return <div className={getStyle(breakpoint)}>
        <div className={styles.first}>{lessThan}</div>
        <div className={styles.second}>{moreThan}</div>
    </div>
})