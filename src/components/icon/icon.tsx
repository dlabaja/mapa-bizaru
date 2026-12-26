import {IconType} from "@/enums/icon-type";
import {Image} from "@/components/image/image";
import google from "@/assets/icons/google.png";
import remove from "@/assets/icons/remove.png";
import edit from "@/assets/icons/edit.png";
import confirm from "@/assets/icons/confirm.webp";
import error from "@/assets/icons/error.png";
import info from "@/assets/icons/info.png";
import add from "@/assets/icons/add.png";
import logout from "@/assets/icons/logout.png";
import back from "@/assets/icons/back.png";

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
                return edit;
            case IconType.CONFIRM:
                return confirm;
            case IconType.ERROR:
                return error;
            case IconType.INFO:
                return info;
            case IconType.ADD:
                return add;
            case IconType.LOGOUT:
                return logout;
            case IconType.BACK:
                return back;
        }
    }

    return <Image image={getImage(icon)} width={width} height={height} alt={"icon"}/>
}



