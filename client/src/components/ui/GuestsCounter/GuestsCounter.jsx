import Plus from "../../icons/Plus";
import GuestNumber from "./GuestNumber";

export default function GuestsCounter({min, max,}) {
    return (<>
    
        <div className="guests_block">
            <GuestNumber label="Adults" hint="Age +17"/>
            <GuestNumber label="Children" hint="Age 0 to 17"/>
            <GuestNumber label="Pets"/>
        </div>
        <button className="addRoom">
            <Plus color="var(--color-primary-500)"/>
            <span>Add Room</span>
        </button>
    
    </>)
}