"use client"

import {createContext, useState} from "react";

export const UploadImageContext = createContext();

export default function UploadImageProvier({ children }) {
    const [imageData, setImageData] = useState({
        width: 0,
        height: 0,
        data: new Uint8Array()
    });

    return <UploadImageContext.Provider value={{ imageData, setImageData }}>{children}</UploadImageContext.Provider>;
}
