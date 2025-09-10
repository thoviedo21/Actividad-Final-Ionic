import React, { useState } from 'react';
import { registerWithEmail } from '../auth';

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    try {
      await registerWithEmail(email, password);
      alert('Registro exitoso');
    } catch (error) {
      alert('Error al registrar');
    }
  };

  return (
    <div>
      <h1>Registrar</h1>

      <input
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>Registrar</button>
    </div>
  );
};

export default Register;
