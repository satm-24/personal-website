export type Kind = 'clear' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm';

const URL =
	'https://api.open-meteo.com/v1/forecast?latitude=42.3736&longitude=-71.1097&current=temperature_2m,weather_code,is_day&temperature_unit=fahrenheit';

/** WMO weather codes, as Open-Meteo reports them. */
export function describe(code: number): { kind: Kind; label: string } {
	if (code >= 95) return { kind: 'storm', label: 'thunderstorms' };
	if (code === 85 || code === 86) return { kind: 'snow', label: 'snow showers' };
	if (code >= 80) return { kind: 'rain', label: 'rain showers' };
	if (code >= 71) return { kind: 'snow', label: 'snow' };
	if (code >= 61)
		return { kind: 'rain', label: code === 66 || code === 67 ? 'freezing rain' : 'rain' };
	if (code >= 51) return { kind: 'rain', label: 'drizzle' };
	if (code >= 45) return { kind: 'fog', label: 'fog' };
	if (code === 3) return { kind: 'cloudy', label: 'overcast' };
	if (code === 2) return { kind: 'cloudy', label: 'partly cloudy' };
	return { kind: 'clear', label: 'clear' };
}

export async function cambridgeWeather() {
	const res = await fetch(URL);
	if (!res.ok) throw new Error(`Open-Meteo returned ${res.status}`);
	const { current } = await res.json();
	return {
		...describe(current.weather_code),
		temp: Math.round(current.temperature_2m) as number,
		night: current.is_day === 0
	};
}
