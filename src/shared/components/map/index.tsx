import React, { useEffect } from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { IStore } from 'shared/lib/types/general.type';
import { useThemeState } from 'shared/providers/theme';
import { mapDarkTheme, mapSilverTheme } from './map.themes';



interface Props {
    stores: IStore[];
    id?: string;
}

const center = {
    lat: 56.937405217871266,
    lng: 24.101536328836062,
};

export const Map: React.FC<Props> = React.memo(({ stores }) => {
    const theme = useThemeState();
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: 'AIzaSyBD_P22fyjmupTyqGW0Lbcz6_f2G8w7MVA',
    });

    // const [map, setMap] = React.useState<google.maps.Map | null>(null);

    return isLoaded ? (
        <GoogleMap
            mapContainerStyle={{
                width: '100%',
                height: '100%',
            }}
            options={{
                zoom: 18,
                zoomControl: true,
                tilt: 0,
                gestureHandling: 'auto',
                mapTypeId: 'terrain',
                styles: theme === 'light' ? mapDarkTheme : mapSilverTheme,
                mapTypeControl: false,
                streetViewControl: false,
            }}
            center={center}
            zoom={18}
            // onLoad={(map) => setMap(map)}
        >
            {stores.map((store) => (
                <Marker
                    position={{
                        lat: store.locX,
                        lng: store.locY,
                    }}
                    icon={
                        theme === 'dark'
                            ? '/img/icons/rimz-location.v2.svg'
                            : '/img/icons/rimz-location-light.v2.svg'
                    }
                />
            ))}
        </GoogleMap>
    ) : null;
});
