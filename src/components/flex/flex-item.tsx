import {IFlexProps} from "@/components/flex/flex-props";
import {Flex} from "@/components/flex/flex";
import {FlexGap} from "@/enums/flex";

interface Props extends IFlexProps {
}

export function FlexItem(props: Props) {
    const {children} = props;

    return <Flex {...props} isRow={false} gap={FlexGap.SMALLEST_4}>
        {children}
    </Flex>
}