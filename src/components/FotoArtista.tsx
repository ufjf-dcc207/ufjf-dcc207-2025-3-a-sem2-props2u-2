
import { useState } from 'react';
import './FotoArtista.css'; 

const fotos = [
    "https://f4.bcbits.com/img/0017910299_0",
    "https://f4.bcbits.com/img/a3251624428_16.jpg",
    "https://i.redd.it/8xsk0tricn1b1.jpg",
    "https://www.roughtrade.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0867%2F1120%2F6219%2Fcollections%2Ftest_ea20df69_thumbnail_4096_4f3c102e-50bf-4379-95dc-3ae5450882a2.jpg%3Fv%3D1726510863&w=3840&q=100"
  ];

export function FotoArtista() {
  

  const [indiceAtual, setIndiceAtual] = useState(0);


  function proximaFoto() {
    setIndiceAtual((indiceAtual + 1)% fotos.length);
  }

  return (
    <div className="foto-artista-container">
      <button className="button-container" onClick={proximaFoto}>
      <img className="foto-container" src={fotos[indiceAtual]} alt="Foto do Artista" />
      </button>

    </div>
  );
}