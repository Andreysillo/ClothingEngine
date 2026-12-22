/* Three.js part of the jacket index. Loaded with import() only when the section
   gets close, so `three` stays out of the main bundle. Renders on demand: the
   caller asks for a frame when the angle or the size changes. */
import {
  Box3, CanvasTexture, DirectionalLight, Group, Mesh, MeshStandardMaterial, NeutralToneMapping,
  PerspectiveCamera, PlaneGeometry, PMREMGenerator, Raycaster, Scene, SRGBColorSpace, Vector2, Vector3, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const FOV = 30;
const DIST = 4;
const ASPECT = 1;   // square stage (see values.css)

// Woven "CE" label: cream ground, stitched edge, Inter 900 (loaded by the caller).
function makePatch(renderer) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 272;   // a touch taller than wide, like the model's own chest patch
  const g = c.getContext('2d');
  g.fillStyle = '#ebe5d6';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = 'rgba(0,0,0,0.35)';
  g.lineWidth = 4;
  g.setLineDash([10, 8]);
  g.strokeRect(14, 14, c.width - 28, c.height - 28);
  g.fillStyle = '#111';
  g.font = '900 128px Inter, system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('CE', c.width / 2, c.height / 2 + 6);
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const mat = new MeshStandardMaterial({ map, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -4 });
  return new Mesh(new PlaneGeometry(1, c.height / c.width), mat);
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {string} url GLB file
 * @param {{x:number, y:number}} patch where the patch sits in the front view, in % of the stage
 */
export async function createJacketScene(canvas, url, patch) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.matchMedia('(max-width: 700px)').matches ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = NeutralToneMapping;   // keeps the black canvas black, not grey

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environment = env;
  const key = new DirectionalLight(0xffffff, 1.4);
  key.position.set(-1.5, 2, 3);   // one light direction, top left, like the hero photo
  scene.add(key);

  const camera = new PerspectiveCamera(FOV, ASPECT, 0.1, 20);
  camera.position.set(0, 0, DIST);

  const { scene: model } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url);

  // Centre it and fit it in the frame at every angle (the diagonal covers a full turn when dragged).
  const box = new Box3().setFromObject(model);
  const size = box.getSize(new Vector3());
  const centre = box.getCenter(new Vector3());
  const viewH = 2 * DIST * Math.tan((FOV * Math.PI) / 360);
  const s = Math.min((0.86 * viewH) / size.y, (0.94 * viewH * ASPECT) / Math.hypot(size.x, size.z));
  model.scale.setScalar(s);
  model.position.copy(centre).multiplyScalar(-s);
  const pivot = new Group();
  pivot.add(model);
  scene.add(pivot);
  scene.updateMatrixWorld(true);

  // Stick the CE patch on the chest: cast a ray through its spot in the front view.
  camera.updateMatrixWorld();   // not rendered yet: without this the ray starts at the origin, inside the jacket
  const ray = new Raycaster();
  ray.setFromCamera(new Vector2(patch.x / 50 - 1, 1 - patch.y / 50), camera);
  const [hit] = ray.intersectObject(model, true);
  if (hit?.face) {
    const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
    const label = makePatch(renderer);
    label.scale.setScalar(0.1 * size.y * s);   // 10% of the jacket's height: covers the model's own blank patch
    label.position.copy(hit.point).addScaledVector(n, 0.012);   // the model's patch sticks out of the pocket
    label.lookAt(label.position.clone().add(n));
    pivot.add(label);   // pivot is still unrotated, so world space = pivot space here
  }

  const render = () => renderer.render(scene, camera);
  return {
    setRotation(rad) { pivot.rotation.y = rad; render(); },
    resize(w, h) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      render();
    },
    dispose() {
      scene.traverse((o) => {
        o.geometry?.dispose();
        for (const m of [o.material].flat().filter(Boolean)) {
          for (const v of Object.values(m)) if (v?.isTexture) v.dispose();
          m.dispose();
        }
      });
      env.dispose();
      renderer.dispose();
    },
  };
}
