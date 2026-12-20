import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CircleGeometry,
  DirectionalLight,
  EquirectangularReflectionMapping,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Quaternion,
  Raycaster,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  SpotLight,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { base } from '@/lib/studio';
import { bench, mount, workbench } from './workbench';

export const cubeHalf = 0.032;
export const start = new Vector3(0.475, -0.089, cubeHalf);
export const second = new Vector3(0.55, 0.13, cubeHalf);
export const rest = new Vector3(0.488, -0.038, 0.235);

export async function createStage(canvas: HTMLCanvasElement, model: ArrayBuffer) {
  const loader = new TextureLoader();
  const [{ scene: robot }, panorama, oak] = await Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(model, ''),
    loader.loadAsync(base + '/arm/studio.webp'),
    loader.loadAsync(base + '/arm/oak.webp'),
  ]);
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  panorama.colorSpace = SRGBColorSpace;
  panorama.mapping = EquirectangularReflectionMapping;
  scene.environment = scene.background = panorama;
  scene.environmentIntensity = 0.87;
  scene.backgroundBlurriness = 0.068;
  scene.backgroundIntensity = 0.97;
  oak.colorSpace = SRGBColorSpace;
  oak.wrapS = oak.wrapT = RepeatWrapping;
  oak.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  scene.add(workbench(oak));
  robot.position.z = mount.height;
  scene.add(robot);
  robot.traverse((o) => {
    if (o instanceof Mesh) {
      o.castShadow = true;
      o.receiveShadow = true;
      if (o.material.name === 'white') {
        o.material.color.set(0xe3ebee);
        o.material.roughness = 0.29;
        o.material.metalness = 0.16;
      }
    }
  });

  const camera = new PerspectiveCamera(29.3, 1.49, 0.05, 15);
  camera.up.set(0, 0, 1);
  camera.position.set(0.99, -1.63, 1.25);
  camera.lookAt(0.233, 0, 0.277);
  camera.updateMatrixWorld();

  // Rotate the Y-up studio into the Z-up workcell. The room stays out of focus.
  scene.environmentRotation.set(Math.PI / 2, 0, 0.56, 'ZXY');
  const right = new Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const backdrop = new Quaternion().setFromEuler(scene.environmentRotation);
  backdrop.premultiply(new Quaternion().setFromAxisAngle(right, -0.347));
  scene.backgroundRotation.setFromQuaternion(backdrop);

  const ambient = new HemisphereLight(0xe6f0ff, 0xffefd5, 0.35);
  ambient.position.set(0, 0, 1);
  const rim = new DirectionalLight(0xe3efff, 1.1);
  rim.position.set(-2.34, -1.63, 0.98);
  const light = new SpotLight(0xfffaf1, 13.1, 0, 0.54, 0.84);
  light.position.set(0.93, 0.82, 2.09);
  light.target.position.set(0.16, 0.04, 0);
  light.castShadow = true;
  light.shadow.camera.near = 1;
  light.shadow.camera.far = 4;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.normalBias = 0.0018;
  light.shadow.bias = -0.00015;
  light.shadow.radius = 6;
  light.shadow.intensity = 0.59;
  scene.add(ambient, rim, light, light.target);

  const cube = new Mesh(
    new RoundedBoxGeometry(cubeHalf * 2, cubeHalf * 2, cubeHalf * 2, 3, 0.0035),
    new MeshStandardMaterial({ color: 0xf36521, metalness: 0.08, roughness: 0.36 }),
  );
  // The Panda hand is keyed at 45 degrees to its flange. Align the faces with the jaws.
  const wrist = 2.21;
  cube.rotation.z = (3 * Math.PI) / 4 - wrist;
  cube.castShadow = true;
  cube.receiveShadow = true;
  scene.add(cube);
  // Contact occlusion below the mounting plate and block. The moving shadow
  // broadens and fades as the gripper lifts the block away from the surface.
  const stamp = document.createElement('canvas');
  stamp.width = stamp.height = 192;
  const paint = stamp.getContext('2d')!;
  paint.fillStyle = '#1a1613';
  paint.shadowColor = '#1a1613';
  for (const blur of [4, 15, 32]) {
    paint.shadowBlur = blur;
    paint.fillRect(48, 48, 96, 96);
  }
  const shadowMap = new CanvasTexture(stamp);
  shadowMap.colorSpace = SRGBColorSpace;
  const mountShadow = new Mesh(
    new PlaneGeometry(1, 1),
    new MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      opacity: 0.56,
    }),
  );
  mountShadow.position.set(mount.x, 0, 0.0004);
  mountShadow.scale.set(2 * mount.width, 2 * mount.depth, 1);
  const partShadow = new Mesh(mountShadow.geometry, mountShadow.material.clone());
  partShadow.rotation.z = cube.rotation.z;
  scene.add(mountShadow, partShadow);

  const guide = new Group();
  const ring = new Mesh(
    new RingGeometry(0.045, 0.048, 48),
    new MeshBasicMaterial({ color: 0x9c431c }),
  );
  const disc = new Mesh(
    new CircleGeometry(0.045, 48),
    new MeshBasicMaterial({
      color: 0xce845c,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    }),
  );
  guide.add(ring, disc);
  scene.add(guide);

  const joint = (name: string) => robot.getObjectByName(name)!;
  const axes = [1, 2, 3, 4, 5, 6, 7].map((n) => joint('link' + n));
  const offsets = axes.map((axis) => axis.quaternion.clone());
  const fingers = [joint('left_finger'), joint('right_finger')];
  const zAxis = new Vector3(0, 0, 1);
  const rotation = new Quaternion();
  const projected = new Vector3();
  const ray = new Raycaster();
  // Project the cursor onto the wood, then lift the block centre by half its height.
  const table = new Plane(zAxis, 0);
  const normalized = new Vector2();

  function draw(tip: Vector3, part: Vector3, grip: number, landing: Vector3 | null) {
    // The Panda model's link offsets and its downward hand reduce this pose to a planar two-link solve.
    const radial = Math.hypot(tip.x, tip.y) - 0.088;
    const vertical = tip.z - mount.height + 0.107 + 0.103 - 0.333;
    const upper = Math.hypot(0.316, 0.0825),
      lower = Math.hypot(0.384, 0.0825);
    const elbow = Math.acos(
      MathUtils.clamp(
        (radial * radial + vertical * vertical - upper * upper - lower * lower) /
          (2 * upper * lower),
        -1,
        1,
      ),
    );
    const shoulder =
      Math.atan2(radial, vertical) -
      Math.atan2(lower * Math.sin(elbow), upper + lower * Math.cos(elbow)) -
      Math.atan2(0.0825, 0.316);
    const bend = -elbow - Math.atan2(0.0825, 0.316) - Math.atan2(0.0825, 0.384);
    const yaw = Math.atan2(tip.y, tip.x);
    const angles = [yaw, shoulder, 0, bend, 0, shoulder - bend, wrist + yaw];
    axes.forEach((axis, i) =>
      axis.quaternion.copy(offsets[i]).multiply(rotation.setFromAxisAngle(zAxis, angles[i])),
    );
    fingers[0].position.y = 0.04 - grip * (0.04 - cubeHalf);
    fingers[1].position.y = -fingers[0].position.y;
    cube.position.copy(part);
    const height = Math.max(0, part.z - cubeHalf);
    partShadow.position.set(part.x, part.y, 0.0005);
    partShadow.scale.setScalar(4 * cubeHalf + height * 0.65);
    partShadow.material.opacity = 0.88 * Math.exp(-height * 28);
    guide.visible = !!landing;
    if (landing) guide.position.set(landing.x, landing.y, 0.001);
    renderer.render(scene, camera);
    projected.copy(part).project(camera);
    const panel = canvas.parentElement!;
    panel.style.setProperty('--cube-x', (projected.x + 1) * 50 + '%');
    panel.style.setProperty('--cube-y', (1 - projected.y) * 50 + '%');
  }
  function floorAt(event: MouseEvent) {
    const box = canvas.getBoundingClientRect();
    normalized.set(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      1 - ((event.clientY - box.top) / box.height) * 2,
    );
    ray.setFromCamera(normalized, camera);
    const point = new Vector3();
    if (!ray.ray.intersectPlane(table, point)) return null;
    if (
      Math.abs(point.x - bench.x) > bench.width / 2 ||
      Math.abs(point.y - bench.y) > bench.depth / 2
    )
      return null;
    point.z = cubeHalf;
    point.x = MathUtils.clamp(point.x, 0.3, 0.62);
    point.y = MathUtils.clamp(point.y, -0.24, 0.24);
    return point;
  }
  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(
      Math.min(Math.max((devicePixelRatio || 1) * 1.25, 1.5), 3, 2048 / width),
    );
    renderer.setSize(width, height, false);
  }
  function destroy() {
    const geometries = new Set<Mesh['geometry']>();
    const materials = new Set<import('three').Material>();
    scene.traverse((o: Object3D) => {
      if (!(o instanceof Mesh)) return;
      geometries.add(o.geometry);
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) materials.add(m);
    });
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    shadowMap.dispose();
    panorama.dispose();
    oak.dispose();
    light.shadow.dispose();
    renderer.dispose();
  }
  return { draw, floorAt, resize, destroy };
}
