import {IconType} from "@/enums/icon-type";
import {Image} from "@/components/image/image";
import google from "@/assets/icons/google.png";
import remove from "@/assets/icons/remove.png";
import edit from "@/assets/icons/edit.png";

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
            case IconType.REMOVE:
                return remove;
            case IconType.EDIT:
                return edit
        }
    }

    return <Image image={getImage(icon)} width={width} height={height} alt="icon"/>
}



