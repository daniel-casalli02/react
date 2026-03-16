import styles from './Card.module.css'



function Card({nome, tipo, imagem}){
  return (
    <>
    <div className={styles.card}>
        <img src={imagem} className={styles.card_image}></img>
        <h2 className={styles.card_title}>{nome}</h2>
        <p className={styles.card_text}>{tipo}</p>
    </div>
    </>
  );
}


export default Card;