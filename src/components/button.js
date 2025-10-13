"use client"

import {useState} from "react";

import styles from "./button.module.css"

export default function Button({ children, onClick }){
    const [isHovering,setHovering] = useState(false);

    const handleMouseEnter = () => {
        setHovering(true);
    };
    const handleMouseLeave = () => {
        setHovering(false);
    };

    return (
        <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            className={styles.button}
        >
            [<span style={(isHovering) ? {fontStyle: "italic"} : {}}>{children}</span>]
        </div>
    );
}
