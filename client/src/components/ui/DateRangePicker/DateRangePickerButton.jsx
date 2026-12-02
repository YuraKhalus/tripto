import PlusMinus from "../../icons/PlusMinus";
import styles from "./DateRangePicker.module.css"


export default function DateRangePickerButton({text, size, isActive, onClick}) {
    return (
        <button onClick={onClick} className={`${styles.dataRange_changeButton} ${isActive ? styles.active_changeButton : null}`}>
            {size ? <PlusMinus size={size} color={isActive ? "var(--color-primary-500)" : "var(--color-neutral-800)"}/>  : null}
            <span>{text}</span> 
        </button>
    )
}