export class ComponentParkService {
    private _parkElem: HTMLElement|null = null;
    
    public park(id: string) {
        const parkElem = this.getParkElem();
        const elem = document.getElementById(id);
        
        if (!elem) {
            return false;
        }
        
        const elemParent = elem.parentElement;
        
        if (!elemParent) {
            return false;
        }
        
        elem.style.display = "none"
        // append automaticky odebere node od rodiče (vždy je v DOMu jen jednou)
        parkElem.appendChild(elem);
        return true;
    }

    public unpark(id: string, anchor: HTMLElement) {
        const parkElem = this.getParkElem();
        
        const parkedElement = parkElem.childNodes.values()
            .find(x => x.nodeType == Node.ELEMENT_NODE && (x as HTMLElement).id == id) as HTMLElement|undefined;
        
        if (!parkedElement) {
            return false;
        }
        
        anchor.appendChild(parkedElement);
        parkedElement.style.display = "";
        return true;
    }
    
    private getParkElem() {
        if (!this._parkElem) {
            this._parkElem = document.createElement("div");
            this._parkElem.id = "park-elem";
            document.body.appendChild(this._parkElem);
        } 
        return this._parkElem;
    }
}