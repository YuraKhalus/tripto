import { useState } from "react";
import DateRangePicker from "../../../components/ui/DateRangePicker/DateRangePicker";

export default function DateRangePickerSection() {
    const [isClosed, setIsClosed] = useState(true);
    return (
        <>
            <button onClick={() => setIsClosed(!isClosed)}>open</button>
            <DateRangePicker isClosed={isClosed} onClick={() => setIsClosed(!isClosed)}/>
        </>
    )
}