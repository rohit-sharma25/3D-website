import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

export function initMasterTimeline(
  cameraRef: React.MutableRefObject<THREE.PerspectiveCamera | null>,
  scenesGroupRef: React.MutableRefObject<THREE.Group | null>,
  isMobile: boolean
) {
  if (!cameraRef.current || !scenesGroupRef.current) return;

  const camera = cameraRef.current;
  // scenesGroup is available if we want to animate the group itself instead of the camera
  // const scenesGroup = scenesGroupRef.current;

  // We assume there are 7 sections (Hero, DigitalIdentity, AIAssistant, SkillsGalaxy, ProjectsDimension, Testimonials, Contact)
  // Adjust camera positions based on device width
  const mobileXOffset = isMobile ? 0 : 10;
  const mobileZOffset = isMobile ? 10 : 8;
  // We'll move the camera or the scenes group through these "stations"

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#main-scroll-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1, // Smooth scrubbing
    },
  });

  // Section 1 -> 2 (Hero -> Digital Identity)
  tl.to(camera.position, {
    x: 0,
    y: -10, // Move down to Digital Identity scene
    z: 5,
    ease: 'power1.inOut',
  }, 0);

  // Section 2 -> 3 (Digital Identity -> AI Assistant)
  tl.to(camera.position, {
    x: mobileXOffset, // Move right (or stay center on mobile)
    y: -10,
    z: mobileZOffset,
    ease: 'power1.inOut',
  }, 1);
  tl.to(camera.rotation, {
    y: isMobile ? 0 : Math.PI / 4, // Look left slightly (or straight on mobile)
    ease: 'power1.inOut',
  }, 1);

  // Section 3 -> 4 (AI Assistant -> Skills Galaxy)
  tl.to(camera.position, {
    x: mobileXOffset,
    y: -20, // Move down
    z: isMobile ? 20 : 15, // Further back on mobile
    ease: 'power1.inOut',
  }, 2);
  tl.to(camera.rotation, {
    y: 0, // Look straight again
    x: -Math.PI / 8, // Look slightly down at the galaxy
    ease: 'power1.inOut',
  }, 2);

  // Section 4 -> 5 (Skills Galaxy -> Projects Dimension)
  tl.to(camera.position, {
    x: 0,
    y: -30,
    z: isMobile ? 8 : 5,
    ease: 'power1.inOut',
  }, 3);
  tl.to(camera.rotation, {
    x: 0,
    ease: 'power1.inOut',
  }, 3);

  // Section 5 -> 6 (Projects Dimension -> Testimonials)
  tl.to(camera.position, {
    x: isMobile ? 0 : -10,
    y: -30,
    z: isMobile ? 12 : 10,
    ease: 'power1.inOut',
  }, 4);
  tl.to(camera.rotation, {
    y: isMobile ? 0 : -Math.PI / 4, // Look right
    ease: 'power1.inOut',
  }, 4);

  // Section 6 -> 7 (Testimonials -> Contact Portal)
  tl.to(camera.position, {
    x: 0,
    y: -40,
    z: 20, // Final zoom out
    ease: 'power2.inOut',
  }, 5);
  tl.to(camera.rotation, {
    y: 0,
    x: -Math.PI / 16, // Look down slightly at portal
    ease: 'power2.inOut',
  }, 5);

  return tl;
}
