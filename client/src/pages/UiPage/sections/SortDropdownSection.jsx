import { useState } from "react"

import SortDropdown from "../../../components/ui/SortDropdown/SortDropdown"

const dataForSortDropdown = [
    {value: 'Recommended', label: 'Recommended'},
    {value: 'Distance (Near to Far)', label: 'Distance (Near to Far)'},
    {value: 'Top Reviewed', label: 'Top Reviewed'},
    {value: 'Highest Price', label: 'Highest Price'},
    {value: 'Lowest Price', label: 'Lowest Price'},
    {value: 'Star Rating (high to Low)', label: 'Star Rating (high to Low)'},
]

export default function SortDropdownSection() {
    const [selected, setSelected] = useState(dataForSortDropdown[0])

    return (
        <SortDropdown 
            options={dataForSortDropdown} 
            value={selected} 
            onChange={(value) => {
                setSelected(value)
            }} 
        />
    )
}