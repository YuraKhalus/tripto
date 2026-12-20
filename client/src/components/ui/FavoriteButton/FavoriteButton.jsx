import Heart from "../../icons/Heart";
import styles from './FavoriteButton.module.css'

export default function FavoriteButton({active = false, onToggle}) {
    const colorIcon = active ? styles.active : ''
    return (
        <button 
            className={`${styles.button} ${colorIcon}`} 
            aria-pressed={active} 
            aria-label="Додати в обране" 
            onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onToggle()
            }}
            type="button"
        >
            <Heart/>
        </button>
    )
}