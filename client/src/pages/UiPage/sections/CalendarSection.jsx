import CalendarMonth from "../../../components/ui/CalendarMonth/CalendarMonth";

export default function CalendarSection() {
    return (
        <div style={{
            "backgroundColor": "gray",
            "display": "flex",
            "flexWrap": "wrap",
            "padding": "20px",
            "display": "flex",
            "gap": "10px"}}>
            <CalendarMonth />
            <CalendarMonth size="sm"/>
        </div>
        
    )
}