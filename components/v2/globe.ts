/* The hero globe: Earth seen from space, drawn as a fixed grid of dots. Land under a dot makes it grow. */
export const R = 300;
const PITCH = 10;
const TILT = 0.3; // radians the north pole leans toward the viewer
const START = 1.3; // longitude facing the viewer at rest, in radians (South Asia)
const RAD = Math.PI / 180;

// Simplified coastlines as flat lists of longitude, latitude.
const LAND = [
	// North and Central America, Greenland, Arctic islands, Cuba and Hispaniola
	[-168, 66, -156, 71, -130, 70, -110, 68, -95, 72, -82, 68, -94, 60, -93, 57, -82, 55, -79, 51, -77, 56, -78, 62, -70, 61, -64, 59, -56, 52, -65, 48, -61, 46, -70, 43, -74, 40, -76, 35, -81, 31, -80, 25, -83, 29, -90, 30, -97, 27, -97, 21, -94, 18, -90, 21, -87, 21, -88, 16, -83, 15, -83, 10, -78, 9, -80, 7.5, -86, 11, -95, 16, -105, 20, -110, 27, -117, 33, -124, 40, -124, 48, -133, 56, -146, 61, -152, 59, -162, 55, -158, 59, -165, 61],
	[-73, 78, -60, 82, -30, 83, -18, 78, -22, 70, -40, 65, -44, 60, -52, 65, -55, 70],
	[-85, 73, -78, 73, -64, 66, -72, 63, -88, 70],
	[-120, 72, -105, 73, -105, 69, -118, 69],
	[-95, 76, -80, 76, -64, 82, -75, 83, -95, 81],
	[-85, 22, -75, 20.5, -69, 18, -74, 18, -82, 23],
	// South America
	[-78, 8, -72, 12, -62, 10.5, -51, 4, -50, 0, -44, -2.5, -35, -6, -39, -14, -41, -22, -48, -26, -54, -34, -58, -35, -57, -38, -62, -39, -65, -43, -68, -50, -65, -55, -72, -54, -75, -48, -73, -38, -71, -30, -70, -18, -76, -14, -81, -6, -80, 0, -77, 4],
	// Africa, Madagascar
	[-6, 36, 10, 37, 11, 33, 20, 31, 25, 32, 33, 31, 37, 22, 43, 12, 51, 12, 48, 5, 40, -3, 40, -15, 35, -20, 35, -24, 32, -29, 27, -34, 18, -34, 12, -18, 13, -8, 9, -1, 9, 4, 4, 6, -8, 4, -13, 9, -17, 15, -17, 21, -10, 30],
	[49, -12, 50, -16, 47, -25, 44, -24, 44, -17],
	// Europe and Asia
	[-9, 37, -9, 43, -2, 43, -1, 46, -5, 48, 2, 51, 8, 54, 8, 57, 11, 54, 20, 54.5, 24, 59, 30, 60, 22, 61, 25, 65, 21, 64, 17, 61, 18, 59, 13, 55.5, 11, 59, 6, 58, 5, 62, 14, 68, 26, 71, 41, 67, 44, 66, 46, 68, 60, 69, 68, 68, 72, 73, 80, 73, 104, 78, 113, 74, 130, 71, 140, 73, 160, 70, 180, 69, 180, 65, 177, 62, 163, 60, 162, 56, 157, 51, 156, 57, 163, 61, 155, 59, 142, 59, 135, 55, 141, 52, 140, 48, 131, 43, 128, 40, 129, 36, 126, 34.5, 125, 39, 121, 39, 118, 38, 122, 37, 119, 35, 122, 31, 120, 26, 114, 22, 108, 21, 106, 18, 109, 12, 105, 9, 101, 13, 99, 10, 103, 4, 104, 1.5, 101, 3, 98, 9, 98, 16, 94, 16, 91, 22.5, 87, 21.5, 80, 15, 80, 11, 77.5, 8, 74, 15, 73, 20, 70, 21, 67, 25, 57, 26, 51, 28, 48, 30, 51, 25, 56, 25, 60, 22, 55, 17, 43, 12.5, 39, 21, 35, 28, 35, 36, 28, 36.5, 26, 40, 31, 41, 41, 41, 37, 45, 33, 45, 30, 46, 28, 42, 24, 40.5, 24, 38, 22, 36.5, 20, 40, 13, 45.5, 18, 40, 16, 38, 10, 44, 3, 43, 0, 39, -2, 37],
	// British Isles, Iceland, Japan
	[-5, 50, 1, 51, 0, 53, -2, 58, -6, 58, -4, 54],
	[-10, 52, -6, 52, -6, 55, -9, 54],
	[-24, 65.5, -15, 66, -14, 64.5, -20, 63.5],
	[130, 32, 136, 34, 141, 36, 142, 40, 145, 44, 141, 45, 139, 38, 133, 35.5],
	// Sumatra, Java, Borneo, Sulawesi, Philippines, New Guinea
	[95, 5, 104, -2, 106, -6, 102, -4],
	[106, -6, 114, -7, 114, -8.5, 106, -7.5],
	[109, 1, 117, 7, 118, 1, 115, -4, 110, -3],
	[119, 1, 125, 1, 122, -1, 122, -5, 120, -5],
	[120, 18, 122, 18, 126, 8, 122, 8, 121, 13],
	[131, -1, 141, -3, 150, -10, 141, -9, 133, -4],
	// Australia, Tasmania, New Zealand, Antarctica
	[114, -22, 122, -18, 130, -12, 136, -12, 140, -17, 142, -11, 146, -19, 153, -26, 150, -37, 141, -38, 131, -31, 116, -35, 115, -30],
	[145, -41, 148, -41, 147, -43.5],
	[173, -35, 178, -38, 174, -42, 167, -46, 170, -43, 174, -40],
	[-180, -71, 180, -71, 180, -91, -180, -91],
];
const CASPIAN = [47, 45, 53, 46, 54, 37, 49, 38];

const inside = (shape: number[], lon: number, lat: number) => {
	let hit = false;
	for (let i = 0, j = shape.length - 2; i < shape.length; j = i, i += 2) {
		const y0 = shape[i + 1], y1 = shape[j + 1];
		if (y0 > lat !== y1 > lat && lon < ((shape[j] - shape[i]) * (lat - y0)) / (y1 - y0) + shape[i]) hit = !hit;
	}
	return hit;
};

// The map is sampled once, every STEP degrees, then read back with smoothing as the globe turns.
const STEP = 2, COLS = 360 / STEP, ROWS = 180 / STEP;
const map = Float32Array.from({ length: COLS * ROWS }, (_, i) => {
	const lon = -180 + ((i % COLS) + 0.5) * STEP, lat = -90 + (Math.floor(i / COLS) + 0.5) * STEP;
	return LAND.some((shape) => inside(shape, lon, lat)) && !inside(CASPIAN, lon, lat) ? 1 : 0;
});
const land = (lon: number, lat: number) => {
	const x = (lon / RAD + 180) / STEP - 0.5, y = Math.min(ROWS - 1.001, Math.max(0, (lat / RAD + 90) / STEP - 0.5));
	const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
	const at = (cx: number, cy: number) => map[cy * COLS + ((cx % COLS) + COLS) % COLS];
	return (at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx) * (1 - fy) + (at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx) * fy;
};

export const grid: { x: number; y: number; lon: number; lat: number; shade: number }[] = [];
for (let py = -R + PITCH / 2; py < R; py += PITCH) {
	for (let px = -R + PITCH / 2; px < R; px += PITCH) {
		const x = px / R, up = -py / R, d = Math.hypot(x, up);
		if (d > 0.985) continue;
		const z = Math.sqrt(1 - d * d);
		grid.push({
			x: px + R,
			y: py + R,
			lon: START + Math.atan2(x, z * Math.cos(TILT) - up * Math.sin(TILT)),
			lat: Math.asin(up * Math.cos(TILT) + z * Math.sin(TILT)),
			shade: 0.72 + 0.28 * z,
		});
	}
}

/* 0 (sea) to 1 (land). `turn` is how far the Earth has spun, in radians, west to east. */
export const level = ({ lon, lat, shade }: (typeof grid)[number], turn = 0) => land(lon - turn, lat) * shade;

export const dotWidth = (v: number) => 2 + v * 6.8;
export const dotAlpha = (v: number) => 0.38 + v * 0.6;
