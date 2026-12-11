import { clampProgress, type Stop } from './stops';

export type Vec3 = [number, number, number];
export type CameraPose = { position: Vec3; target: Vec3 };

const LANDMARK_RADIUS = 28;
const ARC_DEGREES = 70;
const CAMERA_DISTANCE = 14;
const CAMERA_HEIGHT = 5.5;
const TARGET_HEIGHT = 2.5;
/** Shift the look-at point left so the landmark sits right of the HTML card. */
const FRAME_OFFSET = 3.5;

const INTRO_POSE: CameraPose = { position: [0, 6, 42], target: [0, 8, -60] };
const CONTACT_POSE: CameraPose = { position: [0, 16, 34], target: [0, 12, -80] };

/** Landmarks sit on an arc around the hub (origin), facing the mountain (−z). */
export function landmarkPosition(i: number, n: number): Vec3 {
  const t = n <= 1 ? 0.5 : i / (n - 1);
  const angle = ((-ARC_DEGREES + t * 2 * ARC_DEGREES) * Math.PI) / 180;
  return [LANDMARK_RADIUS * Math.sin(angle), 0, -LANDMARK_RADIUS * Math.cos(angle)];
}

/** n = number of project stops. */
export function poseForStop(stop: Stop, n: number): CameraPose {
  if (stop.kind === 'intro') return INTRO_POSE;
  if (stop.kind === 'contact') return CONTACT_POSE;
  const [x, , z] = landmarkPosition(stop.index - 1, n);
  const dx = x / LANDMARK_RADIUS; // outward direction from the hub
  const dz = z / LANDMARK_RADIUS;
  const rightX = -dz; // screen-right when looking outward
  const rightZ = dx;
  return {
    position: [x - dx * CAMERA_DISTANCE, CAMERA_HEIGHT, z - dz * CAMERA_DISTANCE],
    target: [x - rightX * FRAME_OFFSET, TARGET_HEIGHT, z - rightZ * FRAME_OFFSET],
  };
}

const smoothstep = (t: number) => t * t * (3 - 2 * t);
const lerp3 = (a: Vec3, b: Vec3, t: number): Vec3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

export function poseAt(progress: number, stops: Stop[]): CameraPose {
  const n = stops.length - 2;
  if (stops.length < 2) return INTRO_POSE;
  const scaled = clampProgress(progress) * (stops.length - 1);
  const i = Math.min(Math.floor(scaled), stops.length - 2);
  const t = smoothstep(scaled - i);
  const a = poseForStop(stops[i], n);
  const b = poseForStop(stops[i + 1], n);
  return { position: lerp3(a.position, b.position, t), target: lerp3(a.target, b.target, t) };
}
