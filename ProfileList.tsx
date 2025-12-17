// src/components/ProfilesList.tsx

// Mantenemos la importación y silenciamos el linter
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useState, useEffect } from 'react';
import { supabase, Database } from '../lib/supabase'; // 👈 RUTA CORREGIDA

// Extraemos el tipo de la tabla 'profiles'
type Profile = Database['public']['Tables']['profiles']['Row'];

function ProfilesList() {
    const [profiles, setProfiles] = useState<Profile[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchProfiles() {
            const { data, error } = await supabase
                .from('profiles') // Nombre de la tabla
                .select('id, full_name, email, role, organization_id') // Seleccionamos solo campos clave para ahorrar ancho de banda
                .order('created_at', { ascending: false });

            if (error) {
                setError(error.message);
            } else {
                setProfiles(data as Profile[]);
            }
            setLoading(false);
        }
        fetchProfiles();
    }, []);

    if (loading) return <div style={{ padding: '20px' }}>Cargando perfiles...</div>;
    if (error) return <div style={{ color: 'red', padding: '20px' }}>Error al cargar datos: {error}</div>;

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', margin: '20px' }}>
            <h2>✅ Perfiles Cargados ({profiles.length})</h2>
            {profiles.length > 0 ? (
                <ul>
                    {profiles.map((profile) => (
                        <li key={profile.id} style={{ marginBottom: '5px' }}>
                            <strong>{profile.full_name || profile.email}</strong>
                            (Rol: {profile.role})
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No hay perfiles para mostrar. Revisa si la tabla 'profiles' tiene datos.</p>
            )}
        </div>
    );
}

export default ProfilesList;