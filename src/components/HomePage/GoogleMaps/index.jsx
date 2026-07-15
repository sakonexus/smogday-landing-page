import { Map } from '@vis.gl/react-google-maps';
import PoiMarkers from './PoiMarker';

const GoogleMaps = () => {
  const locations = [
    {
      key: 'belmont_ca',
      location: {
        lat: 37.52105763746327,
        lng: -122.26616690019051,
      },
    },
  ];

  return (
    <div className="w-full">
      <Map
        style={{ display: 'block', height: '450px' }}
        defaultZoom={13}
        defaultCenter={{ lat: 37.52105763746327, lng: -122.26616690019051 }}
        mapId="BELMONT-SMOG-DAY-LOCATION"
        i
      >
        <PoiMarkers pois={locations} />
      </Map>
    </div>
  );
};

export default GoogleMaps;
