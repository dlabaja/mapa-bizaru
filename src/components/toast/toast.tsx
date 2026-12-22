import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import styles from "./toast.module.scss"
import {IconType} from "@/enums/icon-type";
import {Icon} from "@/components/icon/icon";

interface Props {
    text: string
    icon: IconType
}

export const Toast = (props: Props) => {
    const {text, icon} = props;
    
    return <div className={styles.container}>
        <Icon icon={icon} width={20} height={20}/>
        <Text fontSize={FontSize.M_24}>
            {text}
        </Text>
    </div>
}