"use client";
import { useState } from "react";
import decodeImage from "@/lib/decode-image";

export default function ImageRGBExtractor() {
    const [pixels, setPixels] = useState(new Uint8Array());
    const [preview, setPreview] = useState(null);
    const [pixelString, setPixelString] = useState("");
    const [width, setWidth] = useState(0);

    async function handleFile(e) {
        const file = e.target.files?.[0];
        if (!file) return;
        console.log(file.type);

        // preview
        const url = URL.createObjectURL(file);
        setPreview(url);

        const img = new Image();
        img.src = url;
        img.crossOrigin = "Anonymous";

        await new Promise((resolve) => (img.onload = resolve));

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d", {
            willReadFrequently: true,
            colorSpace: "srgb",
            alpha: true,
        });
        ctx.imageSmoothingEnabled = false;
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        // const { data, width, height } = ctx.getImageData(0, 0, img.width, img.height);

        const { width, height, data } = await decodeImage(file);

        setWidth(width);
        setPixels(data);

        let tmp = "";
        for (let i = 0; i < 50; i+=4) {
            tmp += "("+data.at(i)+","+data.at(i+1)+","+data.at(i+2)+","+data.at(i+3)+") \n";
        }
        setPixelString(tmp);
    }

    return (
        <div className="p-4">
            <input type="file" accept="image/*" onChange={handleFile} />
            {preview && (
                <div className="mt-4">
                    <img src={preview} alt="preview" width={width} />
                    <p className="mt-2 text-sm text-gray-600">
                        Extracted {pixels.length} sampled RGB values
                    </p>
                    <pre className="text-xs bg-gray-100 p-2 rounded max-h-64 overflow-y-scroll">
                        {pixelString}
                    </pre>
                </div>
            )}
        </div>
    );
}
