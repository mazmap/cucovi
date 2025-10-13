"use client"

import {useRef, useState} from "react";
import Button from "@/components/button";

export default function ResizableTwoColumns({children}) {
    const [sidebarWidth, setSidebarWidth] = useState(400);
    const isDragging = useRef(false);

    const handleMouseDown = () => {
        isDragging.current = true;
        document.body.style.cursor = "ew-resize";
        document.body.style.userSelect = "none"; // disable text selection
    };

    const handleMouseUp = () => {
        isDragging.current = false;
        document.body.style.cursor = "default";
        document.body.style.userSelect = "auto"; // re-enable text selection
    };


    const handleMouseMove = (e) => {
        if (isDragging.current) {
            const newWidth = window.innerWidth - e.clientX;
            setSidebarWidth(Math.min(Math.max(400, newWidth), window.innerWidth/2)); // Minimum width 100px
        }
    };

    return (
        <div
            style={{ display: "flex", flex: "1", alignItems: "stretch", position: "relative" }}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
        >
            <div style={{
                flex: "1",
                display: "flex",
                flexDirection: "column",
                marginRight: "-4px",
            }}>
                {children[0]}
            </div>
            <div
                style={{
                    width: "8px",
                    cursor: "ew-resize",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "stretch",
                    justifyContent: "center",
                    zIndex: 9999,
                }}
                onMouseDown={handleMouseDown}
            >
                <div style={{
                    width: "2px",
                    background: "#333333",
                }}/>
            </div>
            <div
                style={{
                    width: sidebarWidth,
                    display: "flex",
                    flexDirection: "column",
                    marginLeft: "-4px",
                    position: "relative",
                }}
            >
                <div style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    userSelect: "none",
                }}><Button onClick={()=>{}}>x</Button></div>
                {children[1]}
            </div>
        </div>
    );
}
