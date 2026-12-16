import {Tab} from "@/components/tabs/tab";
import styles from "./tabs.module.scss";
import {useState} from "react";

interface Props {
    titles: string[]
    onChange: (tabIndex: number) => void
}

export const Tabs = (props: Props) => {
    const {titles, onChange} = props;
    const [selected, setSelected] = useState(0);

    return <div className={styles.container}>
        {titles.map((title, i) =>
            <Tab 
                key={i} 
                title={title} 
                selected={i == selected}
                onClick={() => {
                    onChange(i);
                    setSelected(i);
                }}
            />
        )}
    </div>
}