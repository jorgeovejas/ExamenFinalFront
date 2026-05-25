"use client";
import "./style.css";
import { useEffect, useState } from "react";
import { ResultCharactersT } from "./types/RicardoYMortirio";
import api from "@/api/api";
import CharacterChulangano from "./components/CharacterChulangano";
import Paginador from "./components/Paginador";
import Filters from "./components/Filters";

const MainPage = () => {
    const [resultCharacters, setResultCharacters] = useState<ResultCharactersT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState<string>("");
    const [gender, setGender] = useState<string>("");
    const [name, setName] = useState<string>("");

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams({ page: String(page) });
        if (status) params.set("status", status);
        if (gender) params.set("gender", gender);
        if (name) params.set("name", name);

        api.get(`/character?${params.toString()}`)
            .then((e) => {
                setResultCharacters(e.data as ResultCharactersT);
            })
            .catch(() => {
                setResultCharacters(null);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [page, status, gender, name]);

    const totalPages = resultCharacters?.info.pages ?? 0;

    const handleStatusChange = (newStatus: string) => {
        setStatus(newStatus);
        setPage(1);
    };

    const handleGenderChange = (newGender: string) => {
        setGender(newGender);
        setPage(1);
    };

    const handleNameChange = (newName: string) => {
        setName(newName);
        setPage(1);
    };

    return (
        <div className="ContainerMainPage">
            <Filters
                status={status}
                gender={gender}
                onStatusChange={handleStatusChange}
                onGenderChange={handleGenderChange}
                onNameChange={handleNameChange}
            />
            {loading ? (
                <p className="StatusMessage">Cargando</p>
            ) : !resultCharacters || resultCharacters.results.length === 0 ? (
                <p className="StatusMessage">No se encontraron personajes con estas caracteristicas</p>
            ) : (
                <>
                    <div className="CharactersList">
                        {resultCharacters.results.map((e) => (
                            <CharacterChulangano key={e.id} personaje={e} />
                        ))}
                    </div>
                    <Paginador
                        page={page}
                        totalPages={totalPages}
                        setPage={setPage}
                    />
                </>
            )}
        </div>
    );
};

export default MainPage;
