import { useState, useEffect, useRef } from 'react'

import styles from './SortDropdown.module.css'

import ChevronDownSmall from '../../icons/ChevronDownSmall'

export default function SortDropdown({options = [], value, onChange}) {
    const [disable, setDisable] = useState(false)
    const menuRef = useRef(null)

    const selectSort = (e) => {
        onChange({value: e.target.dataset.value, label: e.target.textContent})
        setDisable(false)
    }

    const lists = options.map((list, i) => {
       return (
            <li 
                key={i}
                className={`${styles['dropdownItem']} ${value.value === list.value ? styles['activeSelect'] : ''}`} 
                onClick={selectSort}
                data-value={list.value}
            >
                {list.label}
            </li>
       )
    })

    useEffect(() => {
        if (!disable) return

        const closeMenu = (e) => {       
            if (!menuRef.current.contains(e.target)) {
                setDisable(false)
            }
        }

        document.addEventListener('mousedown', closeMenu)

        return () => {
            document.removeEventListener('mousedown', closeMenu)
        }
    }, [disable])

    useEffect(() => {
        if (!disable) return
        
        const closeMenu = (e) => {
            if (e.type === 'keydown' && e.code === 'Escape') {
                setDisable(false)
            }
        }

        document.addEventListener('keydown', closeMenu)

        return () => {
            document.removeEventListener('keydown', closeMenu)
        }
    }, [disable])

    return (
        <div className={styles['dropdown']} ref={menuRef}>
            <button className={`${styles['dropdownButton']} ${disable ? styles['activeButton'] : ''}`} onClick={() => setDisable(disable => !disable)}>Sort by: {value.label} <ChevronDownSmall/></button>

            <ul className={`${styles['dropdownMenu']} ${disable ? styles.disable : ''}`}>
               {lists}
            </ul>
        </div>
    )
}
