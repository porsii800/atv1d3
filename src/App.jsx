import React, { useState } from 'react';

function SomaInputs() {
  const [valor1, s1] = useState('');
  const [valor2, s2] = useState('');
  const [soma, setSoma] = useState(0);

  const somar = () => setSoma(Number(valor1) + Number(valor2));

  return (
    <div>
      <input type="number" onChange={e => s1(e.target.value)} />
      <input type="number" onChange={e => s2(e.target.value)} />
      <button onClick={somar}>SOMAR</button>
      <p>RESULTADO: {soma}</p>
    </div>
  );
}


export default App
