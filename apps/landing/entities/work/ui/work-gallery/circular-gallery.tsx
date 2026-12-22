"use client";

// Низкоуровневый WebGL-рендерер бесконечной карусели на ogl.
// Адаптировано под бренд: плоская лента, чёрный текст на off-white,
// тап по работе отдаётся наружу через onSelect (а не только драг/скролл).

import {
    Camera,
    Mesh,
    Plane,
    Program,
    Renderer,
    Texture,
    Transform,
} from "ogl";
import {
    forwardRef,
    useEffect,
    useImperativeHandle,
    useRef,
} from "react";

type GL = Renderer["gl"];

export type GalleryItem = { image: string; text: string };

export type CircularGalleryHandle = {
    /** Включает/выключает реакцию на тап (выключаем, пока открыто меню работы). */
    setEnabled: (enabled: boolean) => void;
};

function debounce(func: () => void, wait: number): () => void {
    let timeout = 0;
    return () => {
        window.clearTimeout(timeout);
        timeout = window.setTimeout(func, wait);
    };
}

function lerp(p1: number, p2: number, t: number): number {
    return p1 + (p2 - p1) * t;
}

function getFontSize(font: string): number {
    const match = font.match(/(\d+)px/);
    return match ? parseInt(match[1], 10) : 30;
}

function createTextTexture(
    gl: GL,
    text: string,
    font: string,
    color: string
): { texture: Texture; width: number; height: number } {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not get 2d context");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    context.font = font;
    const metrics = context.measureText(text);
    const textWidth = Math.ceil(metrics.width);
    const fontSize = getFontSize(font);
    const textHeight = Math.ceil(fontSize * 1.3);

    canvas.width = (textWidth + 20) * dpr;
    canvas.height = (textHeight + 20) * dpr;
    context.scale(dpr, dpr);

    context.font = font;
    context.fillStyle = color;
    context.textBaseline = "middle";
    context.textAlign = "center";
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillText(
        text,
        (textWidth + 20) / 2,
        (textHeight + 20) / 2
    );

    const texture = new Texture(gl, { generateMipmaps: false });
    texture.image = canvas;
    return { texture, width: canvas.width, height: canvas.height };
}

interface TitleProps {
    gl: GL;
    plane: Mesh;
    text: string;
    textColor: string;
    font: string;
}

class Title {
    gl: GL;
    plane: Mesh;
    text: string;
    textColor: string;
    font: string;
    mesh!: Mesh;

    constructor({ gl, plane, text, textColor, font }: TitleProps) {
        this.gl = gl;
        this.plane = plane;
        this.text = text;
        this.textColor = textColor;
        this.font = font;
        this.createMesh();
    }

    createMesh() {
        const { texture, width, height } = createTextTexture(
            this.gl,
            this.text,
            this.font,
            this.textColor
        );
        const geometry = new Plane(this.gl);
        const program = new Program(this.gl, {
            vertex: `
                attribute vec3 position;
                attribute vec2 uv;
                uniform mat4 modelViewMatrix;
                uniform mat4 projectionMatrix;
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragment: `
                precision highp float;
                uniform sampler2D tMap;
                varying vec2 vUv;
                void main() {
                    vec4 color = texture2D(tMap, vUv);
                    if (color.a < 0.1) discard;
                    gl_FragColor = color;
                }
            `,
            uniforms: { tMap: { value: texture } },
            transparent: true,
        });
        this.mesh = new Mesh(this.gl, { geometry, program });
        const aspect = width / height;
        const textHeightScaled = this.plane.scale.y * 0.12;
        const textWidthScaled = textHeightScaled * aspect;
        this.mesh.scale.set(textWidthScaled, textHeightScaled, 1);
        this.mesh.position.y =
            -this.plane.scale.y * 0.5 - textHeightScaled * 0.5 - 0.05;
        this.mesh.setParent(this.plane);
    }
}

interface ScreenSize {
    width: number;
    height: number;
}

interface Viewport {
    width: number;
    height: number;
}

interface MediaProps {
    geometry: Plane;
    gl: GL;
    image: string;
    index: number;
    length: number;
    scene: Transform;
    screen: ScreenSize;
    text: string;
    viewport: Viewport;
    bend: number;
    textColor: string;
    borderRadius: number;
    font: string;
    cover: Cover;
}

/** One texture per image: the doubled ribbon shows every work twice. */
type Cover = { texture: Texture; size: Promise<[number, number]> };

function loadCover(gl: GL, url: string): Cover {
    const texture = new Texture(gl, { generateMipmaps: true });
    const size = new Promise<[number, number]>((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = url;
        // Decode off the main thread, then upload at once: a texture first met
        // in the render loop would stall the frame the ribbon scrolls into view.
        void img
            .decode()
            .catch(() => undefined)
            .then(() => {
                if (!img.naturalWidth) return;
                texture.image = img;
                texture.update();
                resolve([img.naturalWidth, img.naturalHeight]);
            });
    });
    return { texture, size };
}

class Media {
    extra = 0;
    geometry: Plane;
    gl: GL;
    image: string;
    index: number;
    length: number;
    scene: Transform;
    screen: ScreenSize;
    text: string;
    viewport: Viewport;
    bend: number;
    textColor: string;
    borderRadius: number;
    font: string;
    cover: Cover;
    program!: Program;
    plane!: Mesh;
    title!: Title;
    scale!: number;
    padding!: number;
    width!: number;
    widthTotal!: number;
    x!: number;
    speed = 0;
    isBefore = false;
    isAfter = false;
    hovered = false;
    hoverValue = 0;

    constructor({
        geometry,
        gl,
        image,
        index,
        length,
        scene,
        screen,
        text,
        viewport,
        bend,
        textColor,
        borderRadius,
        font,
        cover,
    }: MediaProps) {
        this.cover = cover;
        this.geometry = geometry;
        this.gl = gl;
        this.image = image;
        this.index = index;
        this.length = length;
        this.scene = scene;
        this.screen = screen;
        this.text = text;
        this.viewport = viewport;
        this.bend = bend;
        this.textColor = textColor;
        this.borderRadius = borderRadius;
        this.font = font;
        this.createShader();
        this.createMesh();
        this.createTitle();
        this.onResize();
    }

    createShader() {
        const { texture, size } = this.cover;
        this.program = new Program(this.gl, {
            depthTest: false,
            depthWrite: false,
            vertex: `
                precision highp float;
                attribute vec3 position;
                attribute vec2 uv;
                uniform mat4 modelViewMatrix;
                uniform mat4 projectionMatrix;
                uniform float uTime;
                uniform float uSpeed;
                uniform float uHover;
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    vec3 p = position;
                    p.xy *= (1.0 + uHover * 0.2);
                    p.z = (sin(p.x * 4.0 + uTime) * 1.5 + cos(p.y * 2.0 + uTime) * 1.5) * (0.1 + uSpeed * 0.5);
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
                }
            `,
            fragment: `
                precision highp float;
                uniform vec2 uImageSizes;
                uniform vec2 uPlaneSizes;
                uniform sampler2D tMap;
                uniform float uBorderRadius;
                uniform float uHover;
                varying vec2 vUv;

                float roundedBoxSDF(vec2 p, vec2 b, float r) {
                    vec2 d = abs(p) - b;
                    return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
                }

                void main() {
                    vec2 ratio = vec2(
                        min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
                        min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
                    );
                    vec2 uv = vec2(
                        vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
                        vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
                    );
                    vec4 color = texture2D(tMap, uv);
                    color.rgb = mix(color.rgb, vec3(1.0) - color.rgb, uHover);

                    float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
                    float edgeSmooth = 0.002;
                    float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);

                    gl_FragColor = vec4(color.rgb, alpha);
                }
            `,
            uniforms: {
                tMap: { value: texture },
                uPlaneSizes: { value: [0, 0] },
                uImageSizes: { value: [0, 0] },
                uSpeed: { value: 0 },
                uTime: { value: 100 * Math.random() },
                uHover: { value: 0 },
                uBorderRadius: { value: this.borderRadius },
            },
            transparent: true,
        });
        void size.then((value) => {
            this.program.uniforms.uImageSizes.value = value;
        });
    }

    createMesh() {
        this.plane = new Mesh(this.gl, {
            geometry: this.geometry,
            program: this.program,
        });
        this.plane.setParent(this.scene);
    }

    createTitle() {
        this.title = new Title({
            gl: this.gl,
            plane: this.plane,
            text: this.text,
            textColor: this.textColor,
            font: this.font,
        });
    }

    update(
        scroll: { current: number; last: number },
        direction: "right" | "left"
    ) {
        this.plane.position.x = this.x - scroll.current - this.extra;

        const x = this.plane.position.x;
        const H = this.viewport.width / 2;

        if (this.bend === 0) {
            this.plane.position.y = 0;
            this.plane.rotation.z = 0;
        } else {
            const B_abs = Math.abs(this.bend);
            const R = (H * H + B_abs * B_abs) / (2 * B_abs);
            const effectiveX = Math.min(Math.abs(x), H);
            const arc = R - Math.sqrt(R * R - effectiveX * effectiveX);
            if (this.bend > 0) {
                this.plane.position.y = -arc;
                this.plane.rotation.z = -Math.sign(x) * Math.asin(effectiveX / R);
            } else {
                this.plane.position.y = arc;
                this.plane.rotation.z = Math.sign(x) * Math.asin(effectiveX / R);
            }
        }

        this.speed = scroll.current - scroll.last;
        this.program.uniforms.uTime.value += 0.04;
        this.program.uniforms.uSpeed.value = this.speed;

        // Плавная анимация наведения: scale 1.2 + инверсия цвета.
        this.hoverValue = lerp(this.hoverValue, this.hovered ? 1 : 0, 0.12);
        this.program.uniforms.uHover.value = this.hoverValue;
        // Наведённая карточка рисуется поверх соседних (depthTest выключен).
        this.plane.renderOrder = this.hoverValue > 0.01 ? 1 : 0;

        const planeOffset = this.plane.scale.x / 2;
        const viewportOffset = this.viewport.width / 2;
        this.isBefore = this.plane.position.x + planeOffset < -viewportOffset;
        this.isAfter = this.plane.position.x - planeOffset > viewportOffset;
        if (direction === "right" && this.isBefore) {
            this.extra -= this.widthTotal;
            this.isBefore = this.isAfter = false;
        }
        if (direction === "left" && this.isAfter) {
            this.extra += this.widthTotal;
            this.isBefore = this.isAfter = false;
        }
    }

    onResize({
        screen,
        viewport,
    }: { screen?: ScreenSize; viewport?: Viewport } = {}) {
        if (screen) this.screen = screen;
        if (viewport) this.viewport = viewport;
        this.scale = this.screen.height / 1500;
        this.plane.scale.y =
            (this.viewport.height * (900 * this.scale)) / this.screen.height;
        this.plane.scale.x =
            (this.viewport.width * (700 * this.scale)) / this.screen.width;
        this.plane.program.uniforms.uPlaneSizes.value = [
            this.plane.scale.x,
            this.plane.scale.y,
        ];
        this.padding = 2;
        this.width = this.plane.scale.x + this.padding;
        this.widthTotal = this.width * this.length;
        this.x = this.width * this.index;
    }
}

interface AppConfig {
    items: GalleryItem[];
    bend: number;
    textColor: string;
    borderRadius: number;
    font: string;
    scrollSpeed: number;
    scrollEase: number;
    onSelect?: (index: number) => void;
}

class App {
    container: HTMLElement;
    scrollSpeed: number;
    scroll: {
        ease: number;
        current: number;
        target: number;
        last: number;
        position?: number;
    };
    onCheckDebounce: () => void;
    onSelect?: (index: number) => void;
    enabled = true;
    originalLength = 0;
    renderer!: Renderer;
    gl!: GL;
    camera!: Camera;
    scene!: Transform;
    planeGeometry!: Plane;
    medias: Media[] = [];
    screen!: ScreenSize;
    viewport!: Viewport;
    raf = 0;
    /** The ribbon is on screen (or near it) and the tab is visible. */
    inView = false;
    observer!: IntersectionObserver;
    boundUpdate = this.update.bind(this);
    boundOnVisibility = this.syncLoop.bind(this);

    boundOnResize!: () => void;
    boundOnWheel!: (e: Event) => void;
    boundOnTouchDown!: (e: MouseEvent | TouchEvent) => void;
    boundOnTouchMove!: (e: MouseEvent | TouchEvent) => void;
    boundOnTouchUp!: () => void;
    boundOnTouchCancel!: () => void;
    boundOnHover!: (e: MouseEvent) => void;
    boundOnLeave!: () => void;

    isDown = false;
    start = 0;
    downX = 0;
    downY = 0;
    downTime = 0;
    moved = false;
    hovered: Media | null = null;

    constructor(
        container: HTMLElement,
        {
            items,
            bend,
            textColor,
            borderRadius,
            font,
            scrollSpeed,
            scrollEase,
            onSelect,
        }: AppConfig
    ) {
        this.container = container;
        this.scrollSpeed = scrollSpeed;
        this.scroll = { ease: scrollEase, current: 0, target: 0, last: 0 };
        this.onSelect = onSelect;
        this.onCheckDebounce = debounce(this.onCheck.bind(this), 200);
        this.createRenderer();
        this.createCamera();
        this.createScene();
        this.onResize();
        this.createGeometry();
        this.createMedias(items, bend, textColor, borderRadius, font);
        // One frame at once, so the ribbon is not empty before the observer answers.
        this.renderFrame();
        this.addEventListeners();
        this.observeView();
    }

    /** The loop runs only while the ribbon can be seen: off screen it costs nothing. */
    observeView() {
        this.observer = new IntersectionObserver(
            ([entry]) => {
                this.inView = entry.isIntersecting;
                this.syncLoop();
            },
            // A margin starts the loop a little early, so textures upload before the ribbon shows.
            { rootMargin: "25% 0px" }
        );
        this.observer.observe(this.container);
        document.addEventListener("visibilitychange", this.boundOnVisibility);
    }

    syncLoop() {
        const run = this.inView && document.visibilityState === "visible";
        if (run && !this.raf) {
            this.raf = window.requestAnimationFrame(this.boundUpdate);
        } else if (!run && this.raf) {
            window.cancelAnimationFrame(this.raf);
            this.raf = 0;
        }
    }

    createRenderer() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.renderer = new Renderer({
            alpha: true,
            // At 2x the pixels are already small and the card edge is smoothed
            // by the shader mask, so multisampling only costs GPU time.
            antialias: dpr < 2,
            dpr,
        });
        this.gl = this.renderer.gl;
        this.gl.clearColor(0, 0, 0, 0);
        this.container.appendChild(this.renderer.gl.canvas as HTMLCanvasElement);
    }

    createCamera() {
        this.camera = new Camera(this.gl);
        this.camera.fov = 45;
        this.camera.position.z = 20;
    }

    createScene() {
        this.scene = new Transform();
    }

    createGeometry() {
        this.planeGeometry = new Plane(this.gl, {
            heightSegments: 50,
            widthSegments: 100,
        });
    }

    createMedias(
        items: GalleryItem[],
        bend: number,
        textColor: string,
        borderRadius: number,
        font: string
    ) {
        this.originalLength = items.length;
        // Дублируем ленту, чтобы скролл выглядел бесконечным.
        const doubled = items.concat(items);
        const covers = new Map<string, Cover>();
        const coverFor = (url: string) => {
            let cover = covers.get(url);
            if (!cover) {
                cover = loadCover(this.gl, url);
                covers.set(url, cover);
            }
            return cover;
        };
        this.medias = doubled.map(
            (data, index) =>
                new Media({
                    geometry: this.planeGeometry,
                    gl: this.gl,
                    image: data.image,
                    index,
                    length: doubled.length,
                    scene: this.scene,
                    screen: this.screen,
                    text: data.text,
                    viewport: this.viewport,
                    bend,
                    textColor,
                    borderRadius,
                    font,
                    cover: coverFor(data.image),
                })
        );
    }

    onTouchDown(e: MouseEvent | TouchEvent) {
        this.isDown = true;
        this.moved = false;
        this.scroll.position = this.scroll.current;
        const point = "touches" in e ? e.touches[0] : e;
        this.start = point.clientX;
        this.downX = point.clientX;
        this.downY = point.clientY;
        this.downTime = Date.now();
        this.hovered = null;
        this.container.style.cursor = "grabbing";
    }

    onTouchMove(e: MouseEvent | TouchEvent) {
        if (!this.isDown) return;
        const point = "touches" in e ? e.touches[0] : e;
        const x = point.clientX;
        // Вертикальный жест — это скролл страницы, а не тап по работе.
        if (Math.abs(x - this.downX) > 6 || Math.abs(point.clientY - this.downY) > 6)
            this.moved = true;
        const distance = (this.start - x) * (this.scrollSpeed * 0.025);
        this.scroll.target = (this.scroll.position ?? 0) + distance;
    }

    onTouchUp(e?: MouseEvent | TouchEvent) {
        // Слушатель на window: чужие касания ленту не касаются.
        if (!this.isDown) return;
        this.isDown = false;
        this.container.style.cursor = "grab";
        if (!this.moved && Date.now() - this.downTime < 400) {
            // Иначе вслед за тапом придёт click и закроет только что открытый диалог.
            if (e?.type === "touchend" && e.cancelable) e.preventDefault();
            this.handleTap(this.downX, this.downY);
            return;
        }
        this.onCheck();
    }

    /** Браузер забрал жест под скролл страницы: touchend уже не придёт. */
    onTouchCancel() {
        this.isDown = false;
        this.onCheck();
    }

    /** Работа под курсором (или null), с учётом её ширины. */
    mediaAt(clientX: number, clientY: number): Media | null {
        if (!this.medias.length) return null;
        const rect = this.container.getBoundingClientRect();
        if (
            clientX < rect.left ||
            clientX > rect.right ||
            clientY < rect.top ||
            clientY > rect.bottom
        )
            return null;

        const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
        const worldX = (ndcX * this.viewport.width) / 2;

        let nearest: Media | null = null;
        let minDist = Infinity;
        for (const media of this.medias) {
            const dist = Math.abs(media.plane.position.x - worldX);
            if (dist < minDist) {
                minDist = dist;
                nearest = media;
            }
        }
        if (!nearest || minDist > nearest.plane.scale.x / 2) return null;
        return nearest;
    }

    /** Тап без драга: открываем работу под курсором. */
    handleTap(clientX: number, clientY: number) {
        if (!this.enabled || !this.onSelect) return;
        const media = this.mediaAt(clientX, clientY);
        if (media) this.onSelect(media.index % this.originalLength);
    }

    /** Курсор pointer и подсветка работы под мышью. */
    onHover(e: MouseEvent) {
        if (this.isDown) return;
        const over = this.enabled ? this.mediaAt(e.clientX, e.clientY) : null;
        this.hovered = over;
        this.container.style.cursor = over ? "pointer" : "grab";
    }

    onLeave() {
        this.hovered = null;
        if (!this.isDown) this.container.style.cursor = "grab";
    }

    onWheel(e: Event) {
        const wheelEvent = e as WheelEvent;
        // Реагируем только на горизонтальный жест (трекпад), вертикальный
        // скролл оставляем странице, чтобы не конфликтовать с Lenis.
        if (Math.abs(wheelEvent.deltaX) <= Math.abs(wheelEvent.deltaY)) return;
        this.scroll.target +=
            (wheelEvent.deltaX > 0 ? this.scrollSpeed : -this.scrollSpeed) * 0.2;
        this.onCheckDebounce();
    }

    onCheck() {
        if (!this.medias || !this.medias[0]) return;
        const width = this.medias[0].width;
        const itemIndex = Math.round(Math.abs(this.scroll.target) / width);
        const item = width * itemIndex;
        this.scroll.target = this.scroll.target < 0 ? -item : item;
    }

    onResize() {
        this.screen = {
            width: this.container.clientWidth,
            height: this.container.clientHeight,
        };
        this.renderer.setSize(this.screen.width, this.screen.height);
        this.camera.perspective({
            aspect: this.screen.width / this.screen.height,
        });
        const fov = (this.camera.fov * Math.PI) / 180;
        const height = 2 * Math.tan(fov / 2) * this.camera.position.z;
        const width = height * this.camera.aspect;
        this.viewport = { width, height };
        if (this.medias) {
            this.medias.forEach((media) =>
                media.onResize({ screen: this.screen, viewport: this.viewport })
            );
        }
    }

    update() {
        this.renderFrame();
        this.raf = window.requestAnimationFrame(this.boundUpdate);
    }

    renderFrame() {
        this.scroll.current = lerp(
            this.scroll.current,
            this.scroll.target,
            this.scroll.ease
        );
        const direction =
            this.scroll.current > this.scroll.last ? "right" : "left";
        if (this.medias) {
            this.medias.forEach((media) => {
                media.hovered = media === this.hovered;
                media.update(this.scroll, direction);
            });
        }
        this.renderer.render({ scene: this.scene, camera: this.camera });
        this.scroll.last = this.scroll.current;
    }

    addEventListeners() {
        this.boundOnResize = this.onResize.bind(this);
        this.boundOnWheel = this.onWheel.bind(this);
        this.boundOnTouchDown = this.onTouchDown.bind(this);
        this.boundOnTouchMove = this.onTouchMove.bind(this);
        this.boundOnTouchUp = this.onTouchUp.bind(this);
        this.boundOnTouchCancel = this.onTouchCancel.bind(this);
        this.boundOnHover = this.onHover.bind(this);
        this.boundOnLeave = this.onLeave.bind(this);
        this.container.style.cursor = "grab";
        this.container.addEventListener("mousemove", this.boundOnHover);
        this.container.addEventListener("mouseleave", this.boundOnLeave);
        window.addEventListener("resize", this.boundOnResize);
        // Скролл-карусель слушаем только на самом контейнере, чтобы
        // не перехватывать вертикальный скролл страницы (Lenis).
        this.container.addEventListener("wheel", this.boundOnWheel, {
            passive: true,
        });
        this.container.addEventListener("mousedown", this.boundOnTouchDown);
        window.addEventListener("mousemove", this.boundOnTouchMove);
        window.addEventListener("mouseup", this.boundOnTouchUp);
        this.container.addEventListener("touchstart", this.boundOnTouchDown, {
            passive: true,
        });
        window.addEventListener("touchmove", this.boundOnTouchMove, {
            passive: true,
        });
        window.addEventListener("touchend", this.boundOnTouchUp);
        window.addEventListener("touchcancel", this.boundOnTouchCancel);
    }

    destroy() {
        window.cancelAnimationFrame(this.raf);
        this.raf = 0;
        this.observer.disconnect();
        document.removeEventListener("visibilitychange", this.boundOnVisibility);
        this.container.removeEventListener("mousemove", this.boundOnHover);
        this.container.removeEventListener("mouseleave", this.boundOnLeave);
        window.removeEventListener("resize", this.boundOnResize);
        this.container.removeEventListener("wheel", this.boundOnWheel);
        this.container.removeEventListener("mousedown", this.boundOnTouchDown);
        window.removeEventListener("mousemove", this.boundOnTouchMove);
        window.removeEventListener("mouseup", this.boundOnTouchUp);
        this.container.removeEventListener("touchstart", this.boundOnTouchDown);
        window.removeEventListener("touchmove", this.boundOnTouchMove);
        window.removeEventListener("touchend", this.boundOnTouchUp);
        window.removeEventListener("touchcancel", this.boundOnTouchCancel);
        // Browsers keep only a few WebGL contexts; give this one back at once.
        this.gl.getExtension("WEBGL_lose_context")?.loseContext();
        if (
            this.renderer &&
            this.renderer.gl &&
            this.renderer.gl.canvas.parentNode
        ) {
            this.renderer.gl.canvas.parentNode.removeChild(
                this.renderer.gl.canvas as HTMLCanvasElement
            );
        }
    }
}

export interface CircularGalleryProps {
    items: GalleryItem[];
    bend?: number;
    textColor?: string;
    borderRadius?: number;
    font?: string;
    scrollSpeed?: number;
    scrollEase?: number;
    onSelect?: (index: number) => void;
    className?: string;
}

export const CircularGallery = forwardRef<
    CircularGalleryHandle,
    CircularGalleryProps
>(function CircularGallery(
    {
        items,
        bend = 0,
        textColor = "#000000",
        borderRadius = 0,
        font = "500 26px 'Manrope', system-ui, sans-serif",
        scrollSpeed = 2,
        scrollEase = 0.05,
        onSelect,
        className,
    },
    ref
) {
    const containerRef = useRef<HTMLDivElement>(null);
    const appRef = useRef<App | null>(null);
    const onSelectRef = useRef(onSelect);
    onSelectRef.current = onSelect;

    useImperativeHandle(ref, () => ({
        setEnabled: (enabled: boolean) => {
            if (appRef.current) appRef.current.enabled = enabled;
        },
    }));

    useEffect(() => {
        if (!containerRef.current) return;
        const app = new App(containerRef.current, {
            items,
            bend,
            textColor,
            borderRadius,
            font,
            scrollSpeed,
            scrollEase,
            onSelect: (index) => onSelectRef.current?.(index),
        });
        appRef.current = app;
        return () => {
            app.destroy();
            appRef.current = null;
        };
    }, [items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase]);

    return (
        <div
            ref={containerRef}
            className={className}
            aria-hidden="true"
        />
    );
});
