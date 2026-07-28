import type { ICompressor } from "./ICompressor.js";

class CompressorMov implements ICompressor {
    public compress(): void {
        console.log('compressed to:', CompressorMov.name);
    }
}

export default CompressorMov;