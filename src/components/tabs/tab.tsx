import {Text} from "@/components/text/text";
import {FontSize} from "@/enums/text";
import styles from "./tabs.module.scss";
import {cn} from "@/utils/style-utils";

interface Props {
    title: string
    onClick: () => void
    selected: boolean
}

export const Tab = (props: Props) => {
    const {title, selected, onClick} = props;

    return <button onClick={onClick} className={cn(styles.tab, selected && styles.selected)}>
        <Text fontSize={FontSize.ML_28}>
            {title}
        </Text>
    </button>
}