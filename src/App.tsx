import { AlbumView } from './components/AlbumView';
import { AlbumSelecionado } from './components/AlbumSelecionado';
import { useState } from 'react';
import { discografiaJPEGMAFIA } from './dados'; 
import { FotoArtista } from './components/FotoArtista.tsx';

import type { Album } from './dados.ts';

import "./App.css";

interface liberaPlush {
  contador: number;
  indice: number;
  texto: string;
}

function App() {
  const [progresso,setProgresso] = useState<liberaPlush> ({
      contador: 0,
      indice: 0,
      texto: "Clique para começar"
    });

  const [albumClicado,setAlbumClicado] = useState<Album | null>(null);

const lidaClick = () => {
  const contadorNovo = (progresso.contador < 15)? progresso.contador + 1: progresso.contador;
  let indiceNovo =  progresso.indice;
  let textoNovo = progresso.texto;
  if (contadorNovo % 5 == 0 && contadorNovo != 0 && progresso.contador < 15) indiceNovo += 1;
  textoNovo = ((contadorNovo+1)%5 == 0)? "So mais um!" : " ";
  if(contadorNovo == 15) textoNovo = "Parabéns! Você desbloqueou o plushie!";

  const progressoNovo: liberaPlush = {
    ...progresso,
      contador: contadorNovo,
      indice: indiceNovo,
      texto: textoNovo
    };

  setProgresso(progressoNovo);
}
  return (
    <div className="app-container">
      <h1>Discografia de JPEGMAFIA</h1>
      <h2>CLICKS: {progresso.contador}</h2>
      <button className="botao-logo" onClick = {lidaClick}>
      <img className="logo-artista" src="https://d2umolmz9zcmr8.cloudfront.net/unsafe/500x0/filters:no_upscale():quality(60)/contentmedia%2Fb02687b9-a7c9-4c9b-bd30-aabcf2496d74.png"></img>
      </button>
        <h4>{progresso.texto}</h4>
      <div className="foto-artista">
      <FotoArtista indice={progresso.indice}/>
      </div>
      <section className="discografia-grid">

      {discografiaJPEGMAFIA.map((album) => (
        <button key={album.id} className="botao-album" onClick={() =>{
          album && setAlbumClicado(album);
        }}>
        <AlbumView album={album}/>
        </button>
        ))}
      </section>
      {albumClicado && <AlbumSelecionado album={albumClicado} fechar={() => {setAlbumClicado(null)}}/>}
    </div>
  );
}

export default App;