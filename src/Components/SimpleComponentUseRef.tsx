import React, {useRef} from "react";

const SimpleCanvas : React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    const handleButtonClick = ()=>{
        if (canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d')
            ctx?.clearRect(0,0,512,512)
            // 给一个随机颜色
            ctx!.fillStyle = 'red'
            ctx?.fillRect(0,0,512,512)
        }

        if (inputRef) {
            inputRef?.current?.focus()
        }
    }

    return (
        <div>
            <input ref={inputRef} value="Focus me on button click"/>
            <canvas ref={canvasRef} width="512" height="512"/>
            <button onClick={handleButtonClick}>clear canvas</button>
        </div>
    )
}

export default SimpleCanvas;
