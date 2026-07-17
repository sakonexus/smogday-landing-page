import { useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import sunlogo from '@assets/sunlogo.svg';

const PoiMarkers = ({ pois }) => {
  const [selectedKey, setSelectedKey] = useState(
    pois.length ? pois[0].key : null,
  );

  return (
    <>
      {pois.map((poi) => (
        <Marker
          key={poi.key}
          poi={poi}
          selectedKey={selectedKey}
          setSelectedKey={setSelectedKey}
        />
      ))}
    </>
  );
};

function Marker({ poi, selectedKey, setSelectedKey }) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={poi.location}
        title={poi.title}
        onClick={() => setSelectedKey(poi.key)}
      >
        <Pin background="#F1F900" glyphColor="#000" borderColor="#000" />
      </AdvancedMarker>

      {selectedKey === poi.key && (
        <InfoWindow anchor={marker} onCloseClick={() => setSelectedKey(null)}>
          <div>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${poi.location.lat},${poi.location.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-Helvetica font-normal text-md"
            >
              <div className="flex row items-baseline">
                <img className={`w-7`} src={sunlogo} />
                <h3 className="font-SpaceGrotesk font-normal text-xl pb-2 underline text-slate-800 pl-1">
                  {poi.title}
                </h3>
              </div>

              <p className="text-slate-800 pb-2">
                123 Main St
                <br />
                Belmont, CA 94002
              </p>
            </a>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${poi.location.lat},${poi.location.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-xl underline text-blue-900"
            >
              Get Directions
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export default PoiMarkers;
