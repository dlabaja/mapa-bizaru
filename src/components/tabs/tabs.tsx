import {Tab} from "@/components/tabs/tab";
import styles from "./tabs.module.scss";

interface Props {
    selected: number,
    titles: string[]
    onChange: (tabIndex: number) => void
}

export const Tabs = (props: Props) => {
    const {titles, onChange, selected} = props;

    return <div className={styles.container}>
        {titles.map((title, i) =>
            <Tab 
                key={i} 
                title={title} 
                selected={i == selected}
                onClick={() => {
                    onChange(i);
                }}
            />
        )}
    </div>
}