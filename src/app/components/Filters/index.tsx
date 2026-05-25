import { useState, KeyboardEvent } from "react";
import "./styles.css";

const STATUS_CYCLE = ["", "dead", "alive", "unknown"];
const STATUS_LABELS: Record<string, string> = {
    "": "Estado: Todos",
    "dead": "Dead",
    "alive": "Alive",
    "unknown": "unknown",
};

const GENDER_CYCLE = ["", "female", "male", "genderless", "unknown"];
const GENDER_LABELS: Record<string, string> = {
    "": "Genero: Todos",
    "female": "Female",
    "male": "Male",
    "genderless": "Genderless",
    "unknown": "unknown",
};

interface FiltersProps {
    status: string;
    gender: string;
    onStatusChange: (status: string) => void;
    onGenderChange: (gender: string) => void;
    onNameChange: (name: string) => void;
}

const Filters = ({ status, gender, onStatusChange, onGenderChange, onNameChange }: FiltersProps) => {
    const [nameInput, setNameInput] = useState("");

    const cycleStatus = () => {
        const idx = STATUS_CYCLE.indexOf(status);
        onStatusChange(STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length]);
    };

    const cycleGender = () => {
        const idx = GENDER_CYCLE.indexOf(gender);
        onGenderChange(GENDER_CYCLE[(idx + 1) % GENDER_CYCLE.length]);
    };

    const handleSearch = () => {
        onNameChange(nameInput);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleSearch();
    };

    return (
        <div className="FiltersContainer">
            <button className={`FilterBtn ${status ? "FilterBtnActive" : ""}`} onClick={cycleStatus}>
                {STATUS_LABELS[status]}
            </button>
            <button className={`FilterBtn ${gender ? "FilterBtnActive" : ""}`} onClick={cycleGender}>
                {GENDER_LABELS[gender]}
            </button>
            <div className="SearchContainer">
                <input
                    type="text"
                    placeholder="Buscar por nombre"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="SearchInput"
                />
                <button className="SearchBtn" onClick={handleSearch}>Buscar</button>
            </div>
        </div>
    );
};

export default Filters;
