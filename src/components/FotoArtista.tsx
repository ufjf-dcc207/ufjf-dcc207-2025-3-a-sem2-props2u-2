import './FotoArtista.css'; 

const fotos = [
    "https://f4.bcbits.com/img/0017910299_0",
    "https://i.redd.it/8xsk0tricn1b1.jpg",
    "https://www.roughtrade.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0867%2F1120%2F6219%2Fcollections%2Ftest_ea20df69_thumbnail_4096_4f3c102e-50bf-4379-95dc-3ae5450882a2.jpg%3Fv%3D1726510863&w=3840&q=100",
    "https://preview.redd.it/just-ordered-this-dumb-jpeg-plushie-v0-clu2o9skn5he1.jpeg?auto=webp&s=c24026b5054f25b686865b8bd0b8fe7b21672eee"
  ];

interface FotoArtistaProp {
  indice: number;
}

export function FotoArtista({indice}:FotoArtistaProp) {
  return (
    <div className="foto-artista-container">
      <img className="foto-container" src={fotos[indice]} alt="Foto do Artista" />
    </div>
  );
}