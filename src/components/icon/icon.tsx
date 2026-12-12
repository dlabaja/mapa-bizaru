import {IconType} from "@/enums/iconType";
import {Image} from "@/components/image/image";

interface Props {
    icon: IconType
    width?: number
    height?: number
}

export function Icon(props: Props) {
    const {icon, width, height} = props;

    const getImage = (icon: IconType) => {
        return null;
    }

    return <Image image={getImage(icon)} width={width} height={height} alt="icon"/>
}



