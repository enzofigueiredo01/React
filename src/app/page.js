'use client';

import { useState } from 'react';
import Image from "next/image";
import styles from "./page.module.css";

function Estrelas(props) {
  return (
    <div className={styles.starsContainer}>
      {props.quantidade >= 1 && <span>⭐</span>}
      {props.quantidade >= 2 && <span>⭐</span>}
      {props.quantidade >= 3 && <span>⭐</span>}
      {props.quantidade >= 4 && <span>⭐</span>}
      {props.quantidade >= 5 && <span>⭐</span>}
    </div>
  );
}

export default function Home() {
  const [numero, setNumero] = useState(0);

  function handleSubmit() {
    alert('Avaliação feita com sucesso');
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        
       
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        
        <div className={styles.intro}>
          <h1>Formulário de Avaliação</h1>
          
          <div className={styles.formGroup}>
            <label htmlFor="nota">Digite a nota do restaurante: </label>
            <input
              id="nota"
              type="number"
              value={numero}
              onChange={(e) => setNumero(Number(e.target.value))}
              min="1"
              max="5"
              className={styles.inputField}
            />
            <button onClick={handleSubmit} className={styles.primary}>
              Enviar
            </button>
          </div>

        
          <Estrelas quantidade={numero} />
        </div>

      
        <div className={styles.ctas}>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>

      </main>
    </div>
  );
}
