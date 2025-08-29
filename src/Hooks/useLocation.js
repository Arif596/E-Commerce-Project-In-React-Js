import { useState, useEffect } from "react";
import axios from "axios";

const useLocation = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getLocation = async () => {
    try {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          console.log("Lat/Lng:", latitude, longitude);

          const url = `https://api.opencagedata.com/geocode/v1/json?key=8ab0b97df6ae48bdb32b2a6dd18b65a6&q=${latitude}+${longitude}&pretty=1&no_annotations=1`;

          const res = await axios.get(url);
          console.log("Full location", res.data);

          setLocation(res.data);
          setLoading(false);
        },
        (err) => {
          setError(err.message);
          setLoading(false);
        }
      );
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  return { location, loading, error, getLocation };
};

export default useLocation;
