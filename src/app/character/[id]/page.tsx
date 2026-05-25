"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/api/api";
import { CharacterT } from "@/app/types/RicardoYMortirio";
import "./styles.css";

const CharacterDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const [character, setCharacter] = useState<CharacterT | null>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        api.get(`/character/${id}`)
            .then((e) => setCharacter(e.data as CharacterT))
            .catch(() => setNotFound(true))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p className="DetailStatus">Cargando</p>;
    if (notFound || !character) return <p className="DetailStatus">Personaje no encontrado</p>;

    return (
        <div className="DetailContainer">
            <img src={character.image} alt={character.name} />
            <div className="DetailInfo">
                <h1>{character.name}</h1>
                <p><strong>ID:</strong> {character.id}</p>
                <p><strong>Estado:</strong> {character.status}</p>
                <p><strong>genero:</strong> {character.gender}</p>
                <p><strong>Especie:</strong> {character.species}</p>
                <p><strong>Origen:</strong> {character.origin.name}</p>
                <p><strong>Location:</strong> {character.location.name}</p>
            </div>
        </div>
    );
};

export default CharacterDetailPage;
