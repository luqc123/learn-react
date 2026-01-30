import React, {useState} from "react";

const SimpleStateComponent: React.FC = () => {
    const [name, setName] = useState('')
    const [isSelected, setIsSelected] = useState(false)

    const handleNameChange = (newName: string) => {
        setName(newName)
    }

    const handleToggleSelect = () => {
        setIsSelected(!isSelected)
    }

    return (
        <div>
            <input value={name} onChange={(e)=>handleNameChange(e.target.value)}/>
            <button onClick={handleToggleSelect}>
                {isSelected ? 'Select' : 'Unselect'}
            </button>
            <p>name:{name}</p>
        </div>
    )
}

export default SimpleStateComponent
