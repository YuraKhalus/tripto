import styles from "./DateRangePicker.module.css"
import CalendarMonth from "../CalendarMonth/CalendarMonth";
import DateRangePickerButton from "./DateRangePickerButton";
import { useState } from "react";
import Cross from "../../icons/Cross";

export default function DateRangePicker({value = {checkIn: null, checkOut: null}, onChange = null, minDate = new Date(), isClosed, onClick}) {
    const [selectedDuration, setSelectedDuration] = useState("Exact Day")
    const [plusDay, setPlusDay] = useState(1);
    const { checkIn, checkOut } = value;

    const handleClick = (option) => {
        setSelectedDuration(option.text)
        setPlusDay(option.plusDay)
    }


    const DURATION_OPTIONS = [
        { text: "Exact Day", plusDay: 1 },
        { text: "1 Days", size: 16, plusDay: 2 },
        { text: "2 Days", size: 16, plusDay: 3 },
        { text: "3 Days", size: 16, plusDay: 4 },
        { text: "7 Days", size: 16, plusDay: 8 },
    ];

    return (
        <div className={`${isClosed ? styles.modal_window_dataRange_closed : styles.modal_window_dataRange_wrapper}`}>

            <div className={styles.modal_window_dataRange}>
                <h4 className={styles.dataRange_title}>
                    <div className={styles.dataRange_title_container}>
                        <button className={`${styles.dataRange_title_button_date} ${styles.active}`}>Date</button>
                        <button className={styles.dataRange_title_button_date}>Flexible</button>
                    </div>
                   
                </h4>

                <div className={styles.dataRange_calendars_container}>
                    <CalendarMonth size="sm" checkIn={checkIn} checkOn={checkOut} minDate={minDate} windowLength={plusDay} isRangePicker={true}/>
                    <CalendarMonth size="sm" checkIn={checkIn} checkOn={checkOut} minDate={minDate} windowLength={plusDay} isRangePicker={true}/>
                </div>

                <div className={styles.dataRange_changeButtons_container}>
                    {DURATION_OPTIONS.map((option) => (
                        <DateRangePickerButton
                            key={option.text}
                            text={option.text}
                            size={option.size}
                            isActive={selectedDuration === option.text}
                            onClick={() => handleClick(option)}
                        />
                    ))}
                </div>
                
                <div onClick={onClick} className={styles.cross}><Cross size={20} /></div>
            </div>
        </div>
    )
    
}