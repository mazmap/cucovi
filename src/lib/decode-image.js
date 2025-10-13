import {PNG} from "pngjs"
import JPEG from "jpeg-js"

export default function decodeImage(file) {
    if(file.type === "image/png") {
        return decodePNG(file);
    } else if (file.type === "image/jpeg") {
        return decodeJPEG(file);
    }
}

// CODE BELOW BY CHATGPT

async function decodePNG(file) {
    const arrayBuffer = await file.arrayBuffer();
    let buffer = Buffer.from(arrayBuffer);

    return new Promise((resolve, reject) => {
        new PNG().parse(buffer, (err, png) => {
            if (err) return reject(err);

            resolve({
                width: png.width,
                height: png.height,
                data: png.data,
            });
        });
    });
}

async function decodeJPEG(file) {
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    const decoded = JPEG.decode(uint8Array, { useTArray: true });

    return {
        width: decoded.width,
        height: decoded.height,
        data: decoded.data,
    };
}
