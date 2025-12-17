// src/App.tsx (Ejemplo)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
//import React from 'react';
//import ProfilesList from '../../components/ProfilesList';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
//import ProfilesList from './components/ProfilesList';
import ProfilesList from './components/ProfileList.tsx';



function App() {
    return (
        <div className="App">
            <h1>Panel de Administración con Supabase</h1>

            {/* 👈 Insertamos el componente de prueba */}
            <ProfilesList />

            {/* Aquí irían tus otras rutas o componentes */}
        </div>
    );
}

export default App;