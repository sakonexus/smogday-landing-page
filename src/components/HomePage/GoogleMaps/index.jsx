import { Map, APIProvider } from '@vis.gl/react-google-maps';
import PoiMarkers from './PoiMarker';
import { useState } from 'react';
import googleMapsPreviewMb from '@assets/google-maps-preview-mb.jpg';
import googleMapsPreviewDt from '@assets/google-maps-preview-dt.jpg';

const GoogleMaps = () => {
  const [mapLoaded, setMapLoaded] = useState(true);

  const locations = [
    {
      key: 'belmont_ca',
      location: {
        lat: 37.52105763746327,
        lng: -122.26616690019051,
      },
      title: 'Smogday',
      address: '131 Industrial Road, Suite 12, Belmont, CA 94002',
    },
  ];

  return (
    <div className="w-full">
      <APIProvider
        apiKey={import.meta.env.VITE_GOOGLE_MAPS_API}
        onError={() => setMapLoaded(false)}
      >
        {mapLoaded ? (
          <Map
            style={{ display: 'block', height: '450px' }}
            defaultZoom={13}
            defaultCenter={{ lat: 37.52105763746327, lng: -122.26616690019051 }}
            mapId="BELMONT-SMOG-DAY-LOCATION"
          >
            <PoiMarkers pois={locations} />
          </Map>
        ) : (
          <div className="w-full">
            <img
              src={googleMapsPreviewMb}
              className="block md:hidden z-10"
              alt="SmogDay Google Maps preview"
            />
            <img
              src={googleMapsPreviewDt}
              className="hidden md:block h-[450px] z-10"
              alt="SmogDay Google Maps preview"
            />
          </div>
        )}
      </APIProvider>
    </div>
  );
};

export default GoogleMaps;
