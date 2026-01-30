import React from "react";

interface ButtonProps {
    title: string
    onClick: () => void
    disabled?:boolean
}

const SimpleButton: React.FC<ButtonProps> = ({ title, onClick, disabled=false }) => {
    return (
        <button onClick={onClick} disabled={disabled}>
            {title}
        </button>
    )
}

export default SimpleButton;
