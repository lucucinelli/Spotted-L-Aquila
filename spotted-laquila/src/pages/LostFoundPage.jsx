import { Map } from "../components/Map"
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

    console.log("Lost and Found Objects:", lostAndFoundObjects);

    return(<>
        <Map markers={lostAndFoundObjects} center={[42.3500, 13.4000]} zoom={13} />
    </>)
}
export default LostFoundPage


