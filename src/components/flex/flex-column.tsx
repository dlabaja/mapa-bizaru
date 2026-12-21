import {IFlexLayoutProps} from "@/components/flex/flex-props";
import {Flex} from "@/components/flex/flex";

type Props = IFlexLayoutProps

export function FlexColumn(props: Props) {
    const {children} = props;

    return <Flex {...props} isRow={false}>
        {children}
    </Flex>
}