import React, {useEffect, useState} from "react";

export interface PatientCardProps {
    name: string;
    onPatientSelect: (name: string) => void;
}

const PatientCard: React.FC<PatientCardProps> = ({ name, onPatientSelect }) => {
    const [age,setage] = useState<number>(0);

    useEffect(()=>{
        console.log('patient card mounted:',name);
        return ()=>{
            console.log('patient card unmounted:',name);
        }
    }, []) // Empty dependency array ensures this runs only on mount and unmount

    useEffect(() => {
        console.log(`Patient ${name} age changed to:`, age);
    }, [age]);

    return (
        <div className="patient-card" onClick={() => onPatientSelect(name)}>
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <button onClick={(e)=>{
                e.stopPropagation(); // Prevent triggering the card's onClick
                setage(age + 1);
            }}>Increase Age</button>
        </div>
    );
}

export default PatientCard;
