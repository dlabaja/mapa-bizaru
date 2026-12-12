interface Props {
    height: number
}

export function Gap(props: Props) {
    const {height} = props;
    
    return <div style={{height: height}} />
}