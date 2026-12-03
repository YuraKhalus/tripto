import Plus from "../../icons/Plus";
import GuestNumber from "./GuestNumber";
import styles from "./GuestCounter.module.css";

export default function GuestsCounter({min, max,}) {
    return (<>

        <div className={styles.guests}>

        
            <div className={styles.guests_block}>
                <GuestNumber label="Adults" hint="Age +17"/>
                <GuestNumber label="Children" hint="Age 0 to 17"/>
                <GuestNumber label="Pets"/>
            </div>
            <button className={styles.addRoom}>
                <Plus color="var(--color-primary-500)"/>
                <span>Add Room</span>
            </button>
        </div>

    </>)
}