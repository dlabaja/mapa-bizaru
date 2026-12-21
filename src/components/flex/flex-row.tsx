import {Flex} from "@/components/flex/flex";
import {IFlexLayoutProps} from "@/components/flex/flex-props";

type Props = IFlexLayoutProps

export function FlexRow(props: Props) {
    const {children} = props;

    return <Flex {...props} isRow={true}>
        {children}
    </Flex>
}