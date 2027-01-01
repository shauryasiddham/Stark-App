import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { MultiPolygon, Polygon } from 'geojson';
import land from 'world-atlas/land-110m.json';
import { THREE, geo } from './kit';

/** A place on a globe of radius r, matching the map below. */
export const place = (lat: number, lon: number, r: number) => {
  const a = (lat * Math.PI) / 180, b = (lon * Math.PI) / 180;
  return new THREE.Vector3(Math.cos(a) * Math.cos(b), Math.sin(a), -Math.cos(a) * Math.sin(b)).multiplyScalar(r);
};

/** Earth, with real coastlines. */
export function globe(r: number) {
  const c = document.createElement('canvas'), W = (c.width = 2048), H = (c.height = 1024), g = c.getContext('2d')!;
  g.fillStyle = '#3f78b3';
  g.fillRect(0, 0, W, H);
  const topo = land as unknown as Topology<{ land: GeometryCollection }>;
  g.fillStyle = '#86a866';
  g.strokeStyle = '#6d8f50';
  g.lineWidth = 2;
  for (const f of feature(topo, topo.objects.land).features) {
    const s = f.geometry as MultiPolygon | Polygon;
    for (const poly of s.type === 'Polygon' ? [s.coordinates] : s.coordinates) {
      const xs = poly[0].map((p) => p[0]);
      // Fiji crosses the map's edge and would draw a line right around the world
      if (Math.max(...xs) - Math.min(...xs) > 300 && poly[0].every(([, y]) => y < 0 && y > -60)) continue;
      const ice = poly[0].every(([, y]) => y < -60);
      g.fillStyle = ice ? '#eef3f4' : '#86a866';
      g.beginPath();
      for (const ring of poly) ring.forEach(([x, y], i) => (i ? g.lineTo(((x + 180) / 360) * W, ((90 - y) / 180) * H) : g.moveTo(((x + 180) / 360) * W, ((90 - y) / 180) * H)));
      g.fill('evenodd');
      if (!ice) g.stroke();
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return geo(new THREE.SphereGeometry(r, 64, 48), new THREE.MeshStandardMaterial({ map, roughness: 0.75 }));
}

/** The dark half of a globe. Turn it so its -x side faces the Sun. */
export const night = (r: number) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r * 1.012, 48, 32, Math.PI / 2, Math.PI), new THREE.MeshBasicMaterial({ color: '#0b0f1c', transparent: true, opacity: 0.62, depthWrite: false }));
  m.renderOrder = 1;
  return m;
};
