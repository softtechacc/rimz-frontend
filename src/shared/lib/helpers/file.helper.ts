export class FileHelper {
    static isImage(src: string) {
        return /\.(webp|png|jpe?g|giff)$/gi.test(src);
    }

    static isVideo(src: string) {
        return /\.(avi|mp4|webm)$/gi.test(src);
    }

    static toMB(size: number) {
        return size / 1_000_000;
    }
}
