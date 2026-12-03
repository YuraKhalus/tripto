import { useState } from "react";
import GuestsCounter from "../../../components/ui/GuestsCounter/GuestsCounter";

export default function GuestsCounterSection() {
    const [isClosed, setIsClosed] = useState(true);
    return (<>

         <button onClick={() => setIsClosed(!isClosed)}>open</button>
        <GuestsCounter isClosed={isClosed} onClick={() => setIsClosed(!isClosed)}/>

    </>)
}