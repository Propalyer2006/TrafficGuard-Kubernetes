import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";
import { Badge } from "@/components/ui/badge";

// Fix for default Leaflet marker icons not showing in React
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

const ViolationMap = ({ violations }) => {
    // Center of the map (Example: New Delhi)
    // You can change this to Hyderabad (17.3850, 78.4867) or any other city
    // Center of the map (Example: New Delhi)
    const defaultCenter = [28.6139, 77.2090];
    const center = defaultCenter;

    const cityCoordinates = {
        "delhi": [28.6139, 77.2090],
        "new delhi": [28.6139, 77.2090],
        "mumbai": [19.0760, 72.8777],
        "maharashtra": [19.0760, 72.8777],
        "bangalore": [12.9716, 77.5946],
        "bengaluru": [12.9716, 77.5946],
        "karnataka": [12.9716, 77.5946],
        "hyderabad": [17.3850, 78.4867],
        "telangana": [17.3850, 78.4867],
        "chennai": [13.0827, 80.2707],
        "tamil nadu": [13.0827, 80.2707],
        "kolkata": [22.5726, 88.3639],
        "west bengal": [22.5726, 88.3639],
        "pune": [18.5204, 73.8567],
        "ahmedabad": [23.0225, 72.5714],
        "jaipur": [26.9124, 75.7873],
        "lucknow": [26.8467, 80.9462],
        "chandigarh": [30.7333, 76.7794]
    };

    // Helper to generate a position based on city or random variance
    const getPosition = (violation) => {
        let lat, lng;
        const cityKey = violation.city ? violation.city.toLowerCase().trim() : "";
        const stateKey = violation.state ? violation.state.toLowerCase().trim() : "";

        // Try city match, then state match, else default
        const baseCoords = cityCoordinates[cityKey] || cityCoordinates[stateKey] || defaultCenter;

        // Add random jitter so markers don't overlap exactly
        // Use a pseudo-random seed based on ID if possible to keep it consistent, or just random
        // Using random here for simplicity, but in production we might want it deterministic per ID
        lat = baseCoords[0] + (Math.random() - 0.5) * 0.05;
        lng = baseCoords[1] + (Math.random() - 0.5) * 0.05;

        return [lat, lng];
    };

    return (
        <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-card border border-border mt-6">
            <MapContainer
                center={center}
                zoom={12}
                scrollWheelZoom={false}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {violations.map((violation, index) => (
                    <Marker key={violation.id || index} position={getPosition(violation)}>
                        <Popup>
                            <div className="p-2 min-w-[200px]">
                                <h3 className="font-bold text-sm mb-1">{violation.violation_type}</h3>
                                <p className="text-xs text-muted-foreground mb-1">
                                    {violation.vehicle_number}
                                </p>
                                <p className="text-xs mb-2">
                                    {violation.location}, {violation.city} {violation.pincode && `- ${violation.pincode}`}
                                </p>
                                <Badge variant={violation.status === 'paid' ? 'secondary' : 'destructive'} className="text-[10px] px-1 py-0 h-5">
                                    {violation.status.toUpperCase()}
                                </Badge>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default ViolationMap;
