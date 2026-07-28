import type { ICompressor } from "./ICompressor.js";

class CompressorMp4 implements ICompressor {
    public compress(): void {
        console.log('compressed to:', CompressorMp4.name);
    }
}

export default CompressorMp4;