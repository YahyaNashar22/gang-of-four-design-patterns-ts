import type { ICompressor } from "./ICompressor.js";
import type { IOverlay } from "./IOverlay.js";
import OverlayNone from "./OverlayNone.js";

class VideoStorage {
    private _compressor: ICompressor;
    private _overlay   : IOverlay;

    public constructor(compressor: ICompressor, overlay: IOverlay = new OverlayNone()) {
        this._compressor = compressor;
        this._overlay    = overlay;
    }

    public setCompressor(compressor: ICompressor) {
        this._compressor = compressor;
    }

    public setOverlay(overlay: IOverlay) {
        this._overlay = overlay;
    }

    public store(fileName: string) {
        this._compressor.compress();
        this._overlay.apply();
        console.log('file stored at:', fileName);
    }
}

export default VideoStorage;