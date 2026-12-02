import styles from "./DateRangePicker.module.css"
import CalendarMonth from "../CalendarMonth/CalendarMonth";
import DateRangePickerButton from "./DateRangePickerButton";
import { useState } from "react";

export default function DateRangePicker({value = {checkIn: null, checkOut: null}, onChange = null, minDate = new Date()}) {
    const [selectedDuration, setSelectedDuration] = useState("Exact Day")

    const { checkIn, checkOut } = value;

    const DURATION_OPTIONS = [
        { text: "Exact Day" },
        { text: "1 Days", size: 16 },
        { text: "2 Days", size: 16 },
        { text: "3 Days", size: 16 },
        { text: "4 Days", size: 16 },
    ];

    return (
        <>
        
        
            <div className={styles.modal_window_dataRange}>
                <h4 className={styles.dataRange_title}>
                    <div className={styles.dataRange_title_container}>
                        <button className={`${styles.dataRange_title_button_date} ${styles.active}`}>Date</button>
                        <button className={styles.dataRange_title_button_date}>Flexible</button>
                    </div>
                   
                </h4>

                <div className={styles.dataRange_calendars_container}>
                    <CalendarMonth size="sm" checkIn={checkIn} checkOn={checkOut} minDate={minDate}/>
                    <CalendarMonth size="sm" checkIn={checkIn} checkOn={checkOut} minDate={minDate}/>
                </div>

                <div className={styles.dataRange_changeButtons_container}>
                    {DURATION_OPTIONS.map((option) => (
                        <DateRangePickerButton
                            key={option.text}
                            text={option.text}
                            size={option.size}
                            isActive={selectedDuration === option.text}
                            onClick={() => setSelectedDuration(option.text)}
                        />
                    ))}
                </div>
                
            </div>
        </>
    )
    
}