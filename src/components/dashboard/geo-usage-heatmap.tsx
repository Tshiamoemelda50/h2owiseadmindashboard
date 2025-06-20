import { MapContainer, TileLayer, Polygon, Tooltip as LeafletTooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useState } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Toggle } from "@/components/ui/toggle";
import { cn } from "@/lib/utils";
import { MapPin } from "lucide-react";

// Accurate polygons for demonstration (replace with real geojson or accurate coordinates for your municipality)
const areaPolygons = [
	{
		name: "KaMagugu",
		usage: 506200,
		color: "#2dc937",
		// Updated polygon from provided geojson (converted to [lat, lng] pairs)
		positions: [
			[-25.452143126270244, 31.012998985780627],
			[-25.456034453065058, 31.0125582244591],
			[-25.459571913709738, 31.00579988419497],
			[-25.46058891439982, 31.000461774856717],
			[-25.460058306416258, 30.995711347280064],
			[-25.44665967955592, 30.99365446111358],
			[-25.452143126270244, 31.012998985780627],
		],
	},
	{
		name: "University of Mpumalanga",
		usage: 750000, // or actual usage if available
		color: "#0077B6",
		// Polygon from provided geojson (converted to [lat, lng] pairs)
		positions: [
			[-25.435865493029667, 30.990785292562805],
			[-25.446057694680235, 30.992462877049576],
			[-25.446420864265946, 30.989582974666746],
			[-25.444544664868545, 30.984466436207413],
			[-25.436652948966966, 30.976799885719345],
			[-25.43281469637631, 30.968840132635506],
			[-25.42714076948168, 30.96708161454501],
			[-25.42150216891291, 30.971866338585528],
			[-25.42496838177871, 30.99244982834921],
			[-25.435538581151064, 30.989848431495034],
			[-25.435886382440117, 30.990865962180067],
			[-25.435687932894098, 30.990099600814943],
		],
	},
];

export default function GeoUsageHeatmap() {
	const [satellite, setSatellite] = useState(false);
	return (
		<Card className={cn("glass-card p-6 flex flex-col gap-2 shadow-xl backdrop-blur-lg")}>
			<CardHeader className="pb-2 flex flex-row items-center gap-2">
				<div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#00B4D8]/20 dark:bg-[#0077B6]/30">
					<MapPin className="w-5 h-5 text-[#0077B6] dark:text-[#CAF0F8]" />
				</div>
				<div className="flex-1">
					<span className="text-base font-extrabold text-[#0077B6] dark:text-[#CAF0F8] tracking-wide">
						Geographical Usage Heatmap
					</span>
				</div>
				<Toggle
					pressed={satellite}
					onPressedChange={setSatellite}
					aria-label="Toggle satellite view"
					className="ml-auto text-xs font-semibold text-[#00B4D8] dark:text-[#90e0ef] bg-[#CAF0F8]/60 dark:bg-[#0077B6]/40 px-2 py-0.5 rounded-lg focus:ring-2 focus:ring-[#00B4D8] focus:outline-none transition-colors duration-200"
				>
					{satellite ? "Satellite" : "Standard"}
				</Toggle>
			</CardHeader>
			<CardContent className="pt-0">
				<div style={{ height: "350px", width: "100%", borderRadius: "1rem", overflow: "hidden" }}>
					{/* @ts-ignore: react-leaflet v4 typing issue workaround */}
					<MapContainer
						// @ts-ignore
						center={[-25.42, 30.97]}
						// @ts-ignore
						zoom={13}
						// @ts-ignore
						scrollWheelZoom={false}
						style={{ height: "100%", width: "100%" }}
					>
						{/* @ts-ignore */}
						<TileLayer
							url={satellite
								? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
								: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
							}
							// @ts-ignore
							attribution={satellite
								? 'Tiles © Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
								: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
							}
						/>
						{areaPolygons.map((area) => (
							<Polygon
								key={area.name} 
								positions={area.positions}
								pathOptions={{ color: area.color, fillColor: area.color, fillOpacity: 0.5 }}
							>
								<LeafletTooltip>
									<div>
										<strong>{area.name}</strong>
										<br />Usage: {area.usage.toLocaleString()}L
									</div>
								</LeafletTooltip>
							</Polygon>
						))}
					</MapContainer>
				</div>
			</CardContent>
		</Card>
	);
}
