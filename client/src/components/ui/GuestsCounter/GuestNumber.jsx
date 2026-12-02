import Minus from "../../icons/Minus";
import Plus from "../../icons/Plus";

export default function GuestNumber({label, hint}) {
    return (
        <>
    
            <div className="guest_block">
                <div className="guest_left">
                    <div className="guest_description">
                        <h3 className="guest_label">{label}</h3>
                        <p className="guest_hint">{hint}</p>
                    </div>
                </div>
                <div className="guest_right">
                    <Minus/>
                        <span className="guest_number">1</span>
                    <Plus/>
                </div>
            </div>
        
        </>
    )
}