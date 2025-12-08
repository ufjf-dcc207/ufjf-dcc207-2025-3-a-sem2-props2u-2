import { AlbumView } from './components/AlbumView';
import { AlbumSelecionado } from './components/AlbumSelecionado';
import { useState } from 'react';
import { discografiaJPEGMAFIA } from './dados'; 
import { FotoArtista } from './components/FotoArtista.tsx';

import type { Album } from './dados.ts';

import "./App.css";

function App() {

  const [albumClicado,setAlbumClicado] = useState<Album | null>(null);
  
  return (
    <div className="escala">
    <div className="app-container">
      <h1>Discografia de JPEGMAFIA</h1>
      <img className="logo-artista" src="https://d2umolmz9zcmr8.cloudfront.net/unsafe/500x0/filters:no_upscale():quality(60)/contentmedia%2Fb02687b9-a7c9-4c9b-bd30-aabcf2496d74.png"></img>
      <section className="foto-artista-grid">
      <FotoArtista/>
      </section>
      <section className="discografia-grid">

      {discografiaJPEGMAFIA.map((album) => (
        <button className="botao-album"onClick={() =>{
          album && setAlbumClicado(album);
        }}>
        <AlbumView key={album.id} album={album}/>
        </button>
        ))}
      </section>
      {albumClicado && <AlbumSelecionado album={albumClicado} fechar={() => {setAlbumClicado(null)}}/>}
    </div>
    </div>
  );
}

export default App;