"use client"

import decodeImage from "@/lib/decode-image";
import Button from "@/components/button";
import {useContext, useRef} from "react";
import {UploadImageContext} from "@/contexts/UploadImageContext";

export default function UploadImageSidePanel() {
    const fileInputRef = useRef(null);

    const { setImageData } = useContext(UploadImageContext);

    return <>
        <u>Upload image</u>
        <p>You can upload a custom RGB-image and then analize its cubical complexes.  </p>
        <br/>
        <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                const { width, height, data } = await decodeImage(file);

                setImageData({
                    width: width,
                    height: height,
                    data: data
                });
            }}
        />
        <Button onClick={() =>  fileInputRef.current.click()}>Upload image</Button>
        <hr/>
        <u>Generate image</u>
        <p>Alternatively, you can generate grayscale or RGB images of dimensions of your choosing based on a set seed. </p>
        <br/>
        <Button>Generate grayscale image</Button>
        <Button>Generate RGB image</Button>
    </>;
}
