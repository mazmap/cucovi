"use client";

import { useState, useRef } from "react";

export default function ResizableRightSidebar() {
    const [sidebarWidth, setSidebarWidth] = useState(250);
    const isDragging = useRef(false);

    const handleMouseDown = () => {
        isDragging.current = true;
        document.body.style.cursor = "ew-resize";
    };

    const handleMouseUp = () => {
        isDragging.current = false;
        document.body.style.cursor = "default";
    };

    const handleMouseMove = (e) => {
        if (isDragging.current) {
            const newWidth = window.innerWidth - e.clientX;
            setSidebarWidth(Math.max(100, newWidth)); // Minimum width 100px
        }
    };

    return (
        <div
            style={{ display: "flex"}}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
        >
            <div style={{ flex: 1, background: "#f5f5f5" }}>Content</div>
            <div
                style={{
                    width: "5px",
                    cursor: "ew-resize",
                    background: "#aaa",
                }}
                onMouseDown={handleMouseDown}
            />
            <div
                style={{
                    width: sidebarWidth,
                    background: "#ddd",
                }}
            >
                Sidebar
            </div>
        </div>
    );
}
