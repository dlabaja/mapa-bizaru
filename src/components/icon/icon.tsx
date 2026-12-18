import {IconType} from "@/enums/icon-type";
import {Image} from "@/components/image/image";
import google from "@/assets/icons/google.png"

interface Props {
    icon: IconType
    width?: number
    height?: number
}

export function Icon(props: Props) {
    const {icon, width, height} = props;

    const getImage = (icon: IconType) => {
        switch (icon) {
            case IconType.GOOGLE:
                return google;
        }
    }

    return <Image image={getImage(icon)} width={width} height={height} alt="icon"/>
}



