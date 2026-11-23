"use client";

import { useEffect, useRef } from "react";
import { Briefcase, Play } from "lucide-react";
import type * as THREE from "three";

export default function HeroSection({
  onPlayShowreel,
  onOpenBriefcase,
}: {
  onPlayShowreel: () => void;
  onOpenBriefcase: () => void;
}) {
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let cleanup = () => {};

    const boot = async () => {
      const THREE = await import("three");
      if (disposed || !canvasContainerRef.current) return;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x120d16, 0.028);

      const camera = new THREE.PerspectiveCamera(
        52,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
      );
      camera.position.set(0, 0.4, 15.5);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      const ambientLight = new THREE.AmbientLight(0xf7f3f9, 0.42);
      scene.add(ambientLight);

      const roseGoldLight = new THREE.PointLight(0xe8a598, 4.2, 48);
      roseGoldLight.position.set(8, 6, 9);
      scene.add(roseGoldLight);

      const coralLight = new THREE.PointLight(0xff6f61, 3.6, 48);
      coralLight.position.set(-9, -5, 7);
      scene.add(coralLight);

      const tealRimLight = new THREE.PointLight(0x4fd1c5, 2.8, 42);
      tealRimLight.position.set(0, 8, -5);
      scene.add(tealRimLight);

      const heroOrbitGroup = new THREE.Group();
      scene.add(heroOrbitGroup);

      const torusGeo = new THREE.TorusGeometry(2.35, 0.34, 24, 96);
      const torusMat = new THREE.MeshStandardMaterial({
        color: 0xe8a598,
        metalness: 0.88,
        roughness: 0.16,
        emissive: 0x4a2422,
        emissiveIntensity: 0.45,
      });
      const centralTorus = new THREE.Mesh(torusGeo, torusMat);
      centralTorus.rotation.x = Math.PI * 0.44;
      heroOrbitGroup.add(centralTorus);

      const outerRingGeo = new THREE.TorusGeometry(4.4, 0.055, 16, 128);
      const outerRingMat = new THREE.MeshStandardMaterial({
        color: 0x4fd1c5,
        emissive: 0x134e4a,
        emissiveIntensity: 0.65,
        metalness: 0.6,
        roughness: 0.25,
      });
      const tealOrbitalRing = new THREE.Mesh(outerRingGeo, outerRingMat);
      tealOrbitalRing.rotation.set(0.32, 0.2, 0.15);
      heroOrbitGroup.add(tealOrbitalRing);

      const frameGroup = new THREE.Group();
      const cardCount = 16;
      const cardGeo = new THREE.BoxGeometry(1.05, 0.68, 0.045);

      const cardMatPlum = new THREE.MeshStandardMaterial({
        color: 0x1e1426,
        metalness: 0.65,
        roughness: 0.28,
      });
      const cardMatCoral = new THREE.MeshStandardMaterial({
        color: 0xff6f61,
        emissive: 0x5c1d17,
        metalness: 0.55,
        roughness: 0.32,
      });
      const cardMatRose = new THREE.MeshStandardMaterial({
        color: 0xe8a598,
        metalness: 0.8,
        roughness: 0.22,
      });

      const floatingCards: { mesh: THREE.Mesh; baseAngle: number }[] = [];
      for (let i = 0; i < cardCount; i++) {
        const angle = (i / cardCount) * Math.PI * 2;
        const radius = 5.3 + Math.sin(angle * 2) * 0.55;
        const mat = i % 4 === 0 ? cardMatCoral : i % 3 === 0 ? cardMatRose : cardMatPlum;

        const cardMesh = new THREE.Mesh(cardGeo, mat);
        cardMesh.position.set(
          Math.cos(angle) * radius,
          Math.sin(angle * 2) * 1.35,
          Math.sin(angle) * radius
        );
        cardMesh.lookAt(0, 0, 0);
        frameGroup.add(cardMesh);
        floatingCards.push({ mesh: cardMesh, baseAngle: angle });
      }
      heroOrbitGroup.add(frameGroup);

      const dustCount = 340;
      const dustGeo = new THREE.BufferGeometry();
      const dustPos = new Float32Array(dustCount * 3);
      const dustCol = new Float32Array(dustCount * 3);
      const cRose = new THREE.Color(0xe8a598);
      const cCoral = new THREE.Color(0xff6f61);
      const cTeal = new THREE.Color(0x4fd1c5);

      for (let i = 0; i < dustCount * 3; i += 3) {
        dustPos[i] = (Math.random() - 0.5) * 34;
        dustPos[i + 1] = (Math.random() - 0.5) * 22;
        dustPos[i + 2] = (Math.random() - 0.5) * 22;
        const r = Math.random();
        const chosen = r > 0.35 ? cRose : r > 0.1 ? cCoral : cTeal;
        dustCol[i] = chosen.r;
        dustCol[i + 1] = chosen.g;
        dustCol[i + 2] = chosen.b;
      }
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
      dustGeo.setAttribute("color", new THREE.BufferAttribute(dustCol, 3));
      const dustMat = new THREE.PointsMaterial({
        size: 0.11,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
      });
      const dustField = new THREE.Points(dustGeo, dustMat);
      scene.add(dustField);

      let mouseX = 0;
      let mouseY = 0;
      let scrollOffset = 0;

      const onMouseMove = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      const onScroll = () => {
        scrollOffset = window.scrollY * 0.0018;
      };
      const onResize = () => {
        if (!container) return;
        camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
        camera.updateProjectionMatrix();
        renderer?.setSize(container.clientWidth, container.clientHeight);
      };

      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("scroll", onScroll);
      window.addEventListener("resize", onResize);

      const startedAt = performance.now();

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = (performance.now() - startedAt) / 1000;

        centralTorus.rotation.z = t * 0.35 + scrollOffset;
        centralTorus.rotation.x = Math.PI * 0.44 + Math.sin(t * 0.4) * 0.14;

        tealOrbitalRing.rotation.y = -t * 0.25;
        tealOrbitalRing.rotation.x = 0.32 + Math.cos(t * 0.3) * 0.12;

        frameGroup.rotation.y = t * 0.2 + scrollOffset;
        floatingCards.forEach((item, idx) => {
          item.mesh.position.y = Math.sin(item.baseAngle * 2 + t * 1.3) * 1.4;
          item.mesh.rotation.z = Math.sin(t * 1.1 + idx * 0.4) * 0.18;
        });

        dustField.rotation.y = t * 0.035;
        heroOrbitGroup.position.x += (mouseX * 1.2 - heroOrbitGroup.position.x) * 0.05;
        heroOrbitGroup.position.y += (-mouseY * 0.9 - heroOrbitGroup.position.y) * 0.05;

        renderer?.render(scene, camera);
      };

      animate();

      cleanup = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        if (renderer && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        torusGeo.dispose();
        torusMat.dispose();
        outerRingGeo.dispose();
        outerRingMat.dispose();
        cardGeo.dispose();
        cardMatPlum.dispose();
        cardMatCoral.dispose();
        cardMatRose.dispose();
        dustGeo.dispose();
        dustMat.dispose();
        renderer?.dispose();
      };
    };

    void boot();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-[#160F1D] via-[#120D16] to-[#120D16]"
    >
      <div
        ref={canvasContainerRef}
        className="absolute inset-0 z-0 pointer-events-none opacity-95"
      />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 60% 48%, rgba(18, 13, 22, 0.22) 15%, rgba(18, 13, 22, 0.88) 92%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-[#221528]/85 border border-[#E8A598]/40 backdrop-blur-md mb-6">
            <span className="w-2 h-2 rounded-full bg-[#4FD1C5]" />
            <span className="font-tc text-[11px] tracking-[0.2em] text-[#E8A598] uppercase">
              Zain Anwar • Video Editor • AI VFX • DI Colorist
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.06] text-[#F7F3F9] mb-5">
            CUTS THAT <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#E8A598] via-[#FF6F61] to-[#4FD1C5]">
              COMMAND ATTENTION
            </span>
          </h1>

          <p className="font-body max-w-xl text-base sm:text-lg text-[#D5CCE0] font-light leading-relaxed mb-8">
            Zain Anwar cuts high-impact commercials, neural AI visual synthesis, and film-grade color for modern storytellers.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            <button
              onClick={onPlayShowreel}
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-[#E8A598] to-[#FF6F61] text-[#120D16] font-tc font-bold text-xs tracking-[0.18em] uppercase shadow-xl shadow-[#FF6F61]/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>WATCH 2026 SHOWREEL</span>
            </button>

            <button
              onClick={onOpenBriefcase}
              className="px-7 py-4 rounded-xl bg-[#1D1324]/85 border border-[#E8A598]/50 hover:border-[#4FD1C5] text-[#F7F3F9] font-tc font-semibold text-xs tracking-[0.18em] uppercase backdrop-blur-md transition-all flex items-center justify-center gap-3"
            >
              <Briefcase className="w-4 h-4 text-[#4FD1C5]" />
              <span>OPEN BRIEFCASE</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "COLOR", val: "ACES / 16-Bit" },
              { label: "MASTER", val: "4K / 8K Dolby" },
              { label: "AI SUITE", val: "Gen-4 / Sora" },
              { label: "DELIVERY", val: "24H Dailies" },
            ].map((spec) => (
              <div
                key={spec.label}
                className="p-3 rounded-xl bg-[#191120]/80 border border-[#E8A598]/25 backdrop-blur-md"
              >
                <div className="font-tc text-[10px] text-[#4FD1C5] tracking-widest mb-0.5">
                  {spec.label}
                </div>
                <div className="font-tc text-xs sm:text-sm font-bold text-[#F7F3F9]">
                  {spec.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
