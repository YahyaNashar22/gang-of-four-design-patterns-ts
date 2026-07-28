import type { IOverlay } from "./IOverlay.js";

class OverlayBlur implements IOverlay {
    public apply():void {
        console.log('applied overlay:', OverlayBlur.name);
    }
}

export default OverlayBlur;