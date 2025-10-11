import {useRef, useState} from "react";

export default function Button({ children, onClick }){
    const [isHovering,setHovering] = useState(false);

    const handleMouseEnter = () => {
        setHovering(true);
    };
    const handleMouseLeave = () => {
        setHovering(false);
    };

    return (
        <span
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            style={(isHovering) ? {cursor: "pointer"} : {}}
        >
            [<span style={(isHovering) ? {fontStyle: "italic"} : {}}>{children}</span>]
        </span>
    );
}
