
const URL = "https://nominatim.openstreetmap.org/search?q=";
const PARAMETERS = "&format=jsonv2&limit=5&addressdetails=1&countrycodes=it&accept-language=it";

const request = async (url, method = "GET", body) => {
    const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!response.ok) {
        throw new Error(`${method} ${url}: ${response.status}`);
    }
    return response.json();
}