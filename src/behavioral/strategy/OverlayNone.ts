import type { IOverlay } from "./IOverlay.js";

class OverlayNone implements IOverlay {
    public apply():void {
        console.log('applied overlay:', OverlayNone.name);
    }
}

export default OverlayNone;