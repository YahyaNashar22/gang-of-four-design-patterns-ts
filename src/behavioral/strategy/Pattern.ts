import type { IPattern } from "../../IPattern.js";
import CompressorMov from "./CompressorMov.js";
import CompressorMp4 from "./CompressorMp4.js";
import OverlayBlur from "./OverlayBlur.js";
import VideoStorage from "./VideoStorage.js";

// used to pass different algorithms or behaviors to an object
class StrategyPattern implements IPattern {
    private _videoStorage =new VideoStorage(new CompressorMp4(), new OverlayBlur());

    public run(): void {
        this._videoStorage.store("/users/yahya/documents");
        this._videoStorage.setCompressor(new CompressorMov());
        this._videoStorage.store("/users/yahya/downloads");
    }
}

export default StrategyPattern;