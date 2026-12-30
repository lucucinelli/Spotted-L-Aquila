import Map from "../components/Map"
import { fecthLostAndFoundObjects } from "../api/api";
import { useEffect, useState } from "react";

function LostFoundPage(){
    const [lostAndFoundObjects, setLostAndFoundObjects] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await fecthLostAndFoundObjects();
                setLostAndFoundObjects(data);
            } catch (error) {
                console.error("Error fetching lost and found objects:", error);
            }
        };
        fetchData();
    }, []);

    return(<>
        <Map markers={lostAndFoundObjects} />
    </>)
}
export default LostFoundPage


