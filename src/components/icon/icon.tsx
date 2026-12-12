import {IconType} from "@/enums/icon-type";
import {Image} from "@/components/image/image";
import {StaticImport} from "next/dist/shared/lib/get-img-props";

interface Props {
    icon: IconType
    width?: number
    height?: number
}

export function Icon(props: Props) {
    const {icon, width, height} = props;

    const getImage = (icon: IconType) => {
        return {} as StaticImport;
    }

    return <Image image={getImage(icon)} width={width} height={height} alt="icon"/>
}



