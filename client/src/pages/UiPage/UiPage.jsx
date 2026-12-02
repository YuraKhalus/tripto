import CalendarSection from "./sections/CalendarSection";
import DateRangePickerSection from "./sections/DateRangePickerSection";
import GuestsCounterSection from "./sections/GuestsCounterSection";

export function UiPage() {
    return (
        <>
        <p> Сторінка UI </p>
        <CalendarSection/>
        <DateRangePickerSection/>
        <GuestsCounterSection/>
        </>
    )
}