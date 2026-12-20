import {
  CatmullRomCurve3,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  type Texture,
  TubeGeometry,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Dimensions in metres. The top stays at Z = 0 for the Panda's IK and picking plane.
export const bench = { x: 0.18, y: 0, width: 1.22, depth: 0.78 };
export const mount = { x: -0.04, width: 0.305, depth: 0.252, height: 0.015 };

export function workbench(grain: Texture) {
  const group = new Group();
  const wood = new MeshStandardMaterial({
    map: grain,
    color: 0xd2bfaa,
    roughness: 0.57,
  });
  const frame = new MeshStandardMaterial({
    color: 0x6b7580,
    metalness: 0.58,
    roughness: 0.34,
  });
  const rubber = new MeshStandardMaterial({ color: 0x222327, roughness: 0.76 });
  const steel = new MeshStandardMaterial({ color: 0xc1c4c5, metalness: 0.8, roughness: 0.3 });

  function block(
    material: MeshStandardMaterial,
    width: number,
    depth: number,
    height: number,
    x: number,
    y: number,
    z: number,
    radius: number,
  ) {
    const mesh = new Mesh(new RoundedBoxGeometry(width, depth, height, 2, radius), material);
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  const { width, depth, x, y } = bench;
  const top = block(wood, width, depth, 0.046, x, y, -0.023, 0.006);
  // Keep the veneer grain at the same scale where it wraps over the narrow edge.
  const uv = top.geometry.attributes.uv;
  const normal = top.geometry.attributes.normal;
  const position = top.geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const end = Math.abs(normal.getX(i)) > 0.7;
    const side = Math.abs(normal.getY(i)) > 0.7;
    uv.setXY(
      i,
      (end ? position.getY(i) : position.getX(i)) + 0.5,
      (side || end ? position.getZ(i) - depth / 2 : position.getY(i)) + 0.5,
    );
  }

  // A dark aluminium frame with a recessed rail under the front lip.
  block(frame, width - 0.056, depth - 0.056, 0.072, x, y, -0.082, 0.003);
  block(rubber, width - 0.064, 0.002, 0.008, x, y - depth / 2 + 0.028, -0.082, 0.001);
  block(rubber, 0.002, depth - 0.064, 0.008, x + width / 2 - 0.028, y, -0.082, 0.001);
  for (const dx of [-1, 1]) {
    for (const dy of [-1, 1]) {
      block(
        frame,
        0.064,
        0.064,
        0.65,
        x + dx * (width / 2 - 0.068),
        y + dy * (depth / 2 - 0.068),
        -0.443,
        0.003,
      );
    }
  }

  function boss(material: MeshStandardMaterial, r: number, h: number, sides = 32) {
    const mesh = new Mesh(new CylinderGeometry(r, r, h, sides), material);
    mesh.rotation.x = Math.PI / 2;
    return mesh;
  }

  const plate = block(
    frame,
    mount.width,
    mount.depth,
    mount.height,
    mount.x,
    0,
    mount.height / 2,
    0.004,
  );
  plate.castShadow = true;
  const washer = boss(steel, 0.011, 0.002);
  const bolt = boss(rubber, 0.007, 0.006, 6);
  for (const dx of [-1, 1]) {
    for (const dy of [-1, 1]) {
      const x = mount.x + dx * 0.133;
      const y = dy * 0.105;
      const fastener = washer.clone();
      fastener.position.set(x, y, mount.height + 0.001);
      const cap = bolt.clone();
      cap.position.set(x, y, mount.height + 0.005);
      group.add(fastener, cap);
    }
  }

  // Route the base cable through a grommet, clear of the pickup area.
  const grommet = boss(rubber, 0.032, 0.005);
  grommet.position.set(-0.31, 0.19, 0.001);
  const rim = boss(frame, 0.037, 0.004);
  rim.position.set(-0.31, 0.19, 0);
  const path = new CatmullRomCurve3([
    new Vector3(-0.127, 0, 0.055),
    new Vector3(-0.21, 0, 0.049),
    new Vector3(-0.32, 0.037, 0.012),
    new Vector3(-0.349, 0.125, 0.012),
    new Vector3(-0.315, 0.185, 0.02),
    new Vector3(-0.31, 0.19, 0.001),
  ]);
  const collar = boss(frame, 0.014, 0.045);
  collar.rotation.z = Math.PI / 2;
  collar.position.set(-0.146, 0, 0.054);
  group.add(collar);
  const cable = new Mesh(new TubeGeometry(path, 42, 0.009, 10), rubber);
  cable.castShadow = true;
  group.add(cable, grommet, rim);
  return group;
}
