import React from "react";
import { GoogleMap, useJsApiLoader, Circle, OverlayView } from "@react-google-maps/api";
import { TbTruckLoading } from "react-icons/tb";

const containerStyle = {
    width: "100%",
    height: "680px",
};

interface Vehicle {
    deviceId: number;
    lat: number;
    lng: number;
    vehicleName: string;
    voltage: number;
}

interface MapProps {
    data: Vehicle[];
}

function MyComponent({ data }: MapProps) {
    const { isLoaded } = useJsApiLoader({
        id: "google-map-script",
        googleMapsApiKey: "AIzaSyACaBiDXcoVfn7Xd4ZM-EkTSk-jvJpiecQ",
    });

    const [map, setMap] = React.useState<google.maps.Map | null>(null);
    console.log(map);

    const onLoad = React.useCallback(
        (map: google.maps.Map) => {
            if (!data || data.length === 0) return;

            if (data.length === 1) {
                // ✅ Single vehicle: just center + zoom
                map.setCenter({ lat: data[0].lat, lng: data[0].lng });
                map.setZoom(15);
            } else {
                // ✅ Multiple vehicles: fit bounds
                const bounds = new window.google.maps.LatLngBounds();
                data.forEach((item) => bounds.extend({ lat: item.lat, lng: item.lng }));
                map.fitBounds(bounds);
                // Cap max zoom
                google.maps.event.addListenerOnce(map, "idle", () => {
                    if (map.getZoom() > 16) {
                        map.setZoom(16);
                    }
                });
            }
            setMap(map);
        },
        [data]
    );

    return isLoaded ? (
        <GoogleMap mapContainerStyle={containerStyle} onLoad={onLoad}>
            {data?.map((item) => (
                <React.Fragment key={item.deviceId}>
                    <OverlayView
                        position={{ lat: item.lat, lng: item.lng }}
                        mapPaneName={OverlayView.OVERLAY_LAYER} // ✅ ensures text shows above shapes
                        getPixelPositionOffset={(width, height) => ({
                            x: -(width / 2),
                            y: -(height + 60),
                        })}
                    >
                        <div className="bg-white shadow p-1 rounded-lg border border-gray-300 flex items-center gap-2 w-36">
                            <span className="bg-green-100 p-1 border border-green-200 rounded-md">
                                <TbTruckLoading size={20} />
                            </span>
                            <span className="font-medium">{item.vehicleName}</span>
                        </div>
                    </OverlayView>

                    <Circle
                        center={{ lat: item.lat, lng: item.lng }}
                        radius={8}
                        options={{
                            fillColor: "red",
                            fillOpacity: 0.6, // ✅ must be between 0–1, not 5
                            strokeColor: "red",
                            strokeOpacity: 0.9,
                            strokeWeight: 2,
                        }}
                    />
                </React.Fragment>
            ))}
        </GoogleMap>
    ) : (
        <></>
    );
}

export default React.memo(MyComponent);
