import { useState } from "react"

import FavoriteButton from "../../../components/ui/FavoriteButton/FavoriteButton"
export default function FavoriteButtonSections() {
    const [activeButton, setActiveButton] = useState(false)
    const [activeButton2, setActiveButton2] = useState(true)
    return (
        <>
            <FavoriteButton 
                active={activeButton}
                onToggle={() => {
                    setActiveButton(activeButton => !activeButton)
                }}
            />
            <FavoriteButton 
                active={activeButton2}
                onToggle={() => {
                    setActiveButton2(activeButton2 => !activeButton2)
                }}
            />
        </>
    )   
}