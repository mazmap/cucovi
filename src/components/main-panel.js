"use client"

import {useContext} from "react";
import {UploadImageContext} from "@/contexts/UploadImageContext";

export default function MainPanel({ children }) {
    const { imageData } = useContext(UploadImageContext);

    return <div>{imageData.data.slice(0,50)}</div>;
}
