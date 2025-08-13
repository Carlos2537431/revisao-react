import React, { useEffect, useState } from 'react';

function Usuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((response) => response.json())
            .then((data) => {
                setUsuarios(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error('Erro ao buscar usuários:', error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p>Carregando usuários...</p>;
    }

    return (
        <div>
            <h1>Lista de Usuários</h1>
            <ul>
                {usuarios.map((usuario) => (
                    <li key={usuario.id}>{usuario.name}</li>
                ))}
            </ul>
        </div>
    );
}

export default Usuarios;