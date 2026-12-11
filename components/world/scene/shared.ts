import * as THREE from 'three';

/** Sun sits low, just right of the mountain, setting into the Atlantic. */
export const SUN_DIR = new THREE.Vector3(0.42, 0.07, -1).normalize();

export const SKY = {
  zenith: new THREE.Color('#070b1c'),
  mid: new THREE.Color('#2d2550'),
  horizon: new THREE.Color('#E76F51'),
  sun: new THREE.Color('#F4A259'),
  water: new THREE.Color('#0B1630'),
};
