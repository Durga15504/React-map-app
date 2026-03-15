import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow
});

L.Marker.prototype.options.icon = DefaultIcon;

function MapView() {

  const [position, setPosition] = useState(null);   //stores latitude & longitude
  const [error, setError] = useState("");           //stores error message if location denied

  const [loading, setLoading] = useState(false);

  const getLocation = () => {
    setLoading(true);
    setError("");   // clear previous errors
  
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
        setLoading(false);
      },
       (err) => {
        if (err.code === 1) {
          setError("Please allow location access.");
        } else if (err.code === 2) {
          setError("Location unavailable.");
        } else {
          setError("Something went wrong.");
        }
        setLoading(false);
      }
    );
  };    /*Asks user permission
        If allowed → gives latitude & longitude
        If denied → triggers error callback*/
        

  useEffect(() => {
    getLocation();
  }, []);

  if (error) return <p>{error}</p>;
  if (!position) return <p>Loading location...</p>;

  return (
    <>
      <button onClick={getLocation} disabled={loading}> {loading ? "Getting location..." : "Refresh Location"} </button>

      <MapContainer
        center={position}           //center receives lat,lng
        zoom={13}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer                                             //Without TileLayer → map would be blank
          attribution="&copy; OpenStreetMap contributors"            //loads map tiles from OpenStreetMap
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>                
          <Popup>
            📍 You are here <br />
            Lat: {position[0]} <br />
            Lng: {position[1]}
          </Popup>
        </Marker>
      </MapContainer>
    </>
  );
}

export default MapView;