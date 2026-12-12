export function cn(...classes: (string|undefined|false)[]) {
    return classes.filter(x => x).join(" ")
}