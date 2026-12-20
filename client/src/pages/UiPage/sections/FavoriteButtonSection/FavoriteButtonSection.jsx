import { useState } from "react"

import {Frame} from '../../Frame/Frame'
import FavoriteButton from "../../../../components/ui/FavoriteButton/FavoriteButton"
export function FavoriteButtonSections() {
    const [activeButton, setActiveButton] = useState(false)
    const [activeButton2, setActiveButton2] = useState(true)
    return (
        <Frame title='Favorite button'>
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
        </Frame>
    )   
}