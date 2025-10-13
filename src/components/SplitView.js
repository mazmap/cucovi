"use client"

import ResizableTwoColumns from "@/components/resizable-two-columns";
import decodeImage from "@/lib/decode-image";
import Button from "@/components/button";
import {useRef} from "react";
import UploadImageSidePanel from "@/components/upload-image-sidepanel";
import UploadImageProvier from "@/contexts/UploadImageContext";
import MainPanel from "@/components/main-panel";

export default function SplitView() {

    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            flex: "1",
        }}>
            <UploadImageProvier>
                <ResizableTwoColumns>
                    <div style={{
                        backgroundColor: "#fff",
                        flex: "1",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}>
                        <MainPanel/>
                    </div>
                    <div style={{
                        backgroundColor: "#F9F8F5",
                        flex: "1",
                        padding: "10px",
                    }}>
                        <UploadImageSidePanel/>
                    </div>
                </ResizableTwoColumns>
            </UploadImageProvier>
        </div>
    );
}
