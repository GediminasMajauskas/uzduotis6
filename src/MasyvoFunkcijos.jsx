import React, { useState } from 'react';
import './MasyvoFunkcijos.css'; // CSS

const MasyvoFunkcijos = () => {
  const [skaiciai, setSkaiciai] = useState([12, 5, 8, 21, 6, 14, 3]);

  const generuotiNaujaMasyva = () => {
    const nauji = Array.from({ length: 7 }, () =>
      Math.floor(Math.random() * 1000 + 1)
    );
    setSkaiciai(nauji);
  };

  const isvestiSkaicius = () => skaiciai.join(', ');
  const skaiciuotiVidurki = () =>
    (skaiciai.reduce((sum, sk) => sum + sk, 0) / skaiciai.length).toFixed(2);
  const rastiDidziausia = () => Math.max(...skaiciai);
  const atrinktiLyginius = () => skaiciai.filter((sk) => sk % 2 === 0);

  return (
    <div className="masyvas-wrapper">
      <h2>📊 Skaičių masyvo analizė</h2>

      <button onClick={generuotiNaujaMasyva}>
        🔁 Generuoti naują masyvą
      </button>

      <p>🔢 Skaičiai: <strong>{isvestiSkaicius()}</strong></p>
      <p>📈 Vidurkis: <strong>{skaiciuotiVidurki()}</strong></p>
      <p>⬆️ Didžiausias: <strong>{rastiDidziausia()}</strong></p>
      <p>🟢 Lyginiai skaičiai: <strong>{atrinktiLyginius().join(', ')}</strong></p>
    </div>
  );
};

export default MasyvoFunkcijos;