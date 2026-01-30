export interface PatientCardProps {
    name: string;
    onPatientSelect: (name: string) => void;
}

const PatientCard: React.FC<PatientCardProps> = ({ name, onPatientSelect }) => {
    return (
        <div className="patient-card" onClick={() => onPatientSelect(name)}>
            <h2>{name}</h2>
        </div>
    );
}

export default PatientCard;
