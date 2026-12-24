"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

const folders = ["UXUI", "INTERACTION", "BRANDING", "EDITORIAL DESIGN"];

const projects = {
  UXUI: {
    name: "MONEAR",
    type: "Team project",
    year: "2026",
    category: "UXUI Design",
    date: "2026.09",
    subtitle: "사회초년생을 위한 금융 로드맵 서비스",
    description: {
      body: "MONEAR는 사회초년생의 재무 목표를 구체적인 로드맵으로 설계하고, 이를 실천 가능한 금융 행동으로 연결하는 서비스입니다. 현재의 수입과 지출, 목표와 상황을 바탕으로 나에게 필요한 방향을 찾고, 예상치 못한 변화에도 유연하게 계획을 조정하며 원하는 미래에 한 걸음씩 가까워질 수 있도록 돕습니다.",
      closing: "작은 금융 행동으로 미래의 목표를 가까이, MONEAR.",
    },
    image: "/monear-archiving-hd.png",
    imageWidth: 1920,
    imageHeight: 3694,
    imageAlt: "머니어 아카이빙: 금융 로드맵 서비스 MONEAR의 표지, 앱 화면과 프로젝트 팀 소개",
  },
  BRANDING: {
    name: "Tea-ka",
    type: "Team project",
    year: "2026",
    category: "Branding",
    date: "2026.06",
    subtitle: "오피스의 리추얼을 만드는 블렌딩 티 브랜드",
    description: {
      opening: "Tea-ka는 차를 매개로 오피스 속 자연스러운 소통을 만드는",
      body: "블렌딩 티 브랜드입니다. 리추얼 키트와 라포\u00A0형성\u00A0카드\u00A0등 다양한 브랜드 경험을 통해 사람과 사람을 연결하고, 바쁜 업무 환경 속에서도 부담없이 대화를 시작할 수 있는 새로운 오피스 티 문화를 만들어갑니다.",
    },
    mobileOpening: [
      "Tea-ka는 차를 매개로 오피스 속 자연스러운",
      "소통을 만드는",
    ],
    mobileBody: [
      "블렌딩 티 브랜드입니다.",
      "리추얼 키트와 라포\u00A0형성\u00A0카드\u00A0등 다양한 브랜드 경험을 통해 사람과 사람을 연결하고, 바쁜 업무 환경 속에서도 부담없이 대화를 시작할 수 있는 새로운 오피스 티 문화를 만들어갑니다.",
    ],
    compactDescription: true,
    joinDescriptionOnMobile: true,
    image: "/tea-ka-webportfolio.png",
    imageWidth: 1566,
    imageHeight: 1860,
    imageAlt: "Tea-ka 오피스 티 구독 서비스 브랜드 웹 포트폴리오",
  },
  INTERACTION: {
    name: "Counterweight",
    type: "Personal Project",
    year: "2026",
    category: "Interaction",
    date: "2026",
    subtitle: "",
    description: {
      body: "서로 다른 무게와 위치를 가진 두 요소는 별도의 인터랙션 없이도 순간적인 균형을 만든 뒤, 다시 기울고 반응하며 움직임을 이어간다. 사용자의 드래그가 개입하는 순간 각 요소는 고유한 운동값과 속도로 반응하며, 다시 예측할 수 없는 균형을 찾아간다.",
    },
    mobileBody: [
      "서로 다른 무게와 위치를 가진 두 요소는 별도의",
      "인터랙션 없이도 순간적인 균형을 만든 뒤, 다시 기울고 반응하며 움직임을 이어간다. 사용자의 드래그가 개입하는 순간 각 요소는 고유한 운동값과 속도로 반응하며, 다시 예측할 수 없는 균형을 찾아간다.",
    ],
    media: [
      {
        type: "iframe",
        src: "/dynamic_balance/index.html",
        title: "Counterweight interactive canvas",
      },
    ],
  },
  "EDITORIAL DESIGN": {
    name: "戀人",
    type: "Personal project",
    year: "2026",
    category: "Editorial Design",
    date: "2026",
    subtitle: "자우림 2집 타이틀곡 「미안해 널 미워해」를 재해석한 뮤직북",
    description: {
      opening: "곡에 담긴 사랑과 미움, 애정과 체념이 공존하는 복합적인 감정을 텍스트의 배치와 그리드의 변주를 통해 시각적으로 해석하였다.",
      body: "원문 가사와 해석을 분리해 구성함으로써 곡의 서사와 감정의 층위를 드러내고, 반복적으로 등장하는 선을 활용해 분절된 문장들을 하나의 감정선으로 연결하였다.",
      closing: "이 책은 음악을 읽는 경험과 디자인을 보는 경험이 교차하는 지점에서, 쉽게 사라지지 않는 애증의 감정을 드러낸다.",
    },
    darkMedia: true,
    media: [
      {
        type: "video",
        src: "/musicbook_video.mp4",
        label: "戀人 뮤직북 영상",
      },
      {
        type: "image",
        src: "/musicbook_image.png",
        width: 1920,
        height: 1080,
        alt: "戀人 뮤직북 작업 이미지",
      },
    ],
  },
};

function ProjectMedia({ media }) {
  if (media.type === "iframe") {
    return (
      <iframe
        className={`${styles.portfolioMedia} ${styles.interactiveFrame}`}
        src={media.src}
        title={media.title}
        loading="eager"
        onLoad={(event) => {
          const canvas = event.currentTarget.contentDocument?.querySelector("canvas");

          if (canvas) {
            canvas.style.width = "100%";
            canvas.style.height = "100%";
          }
        }}
      />
    );
  }

  if (media.type === "video") {
    return (
      <video className={styles.portfolioMedia} autoPlay muted loop playsInline preload="metadata" aria-label={media.label}>
        <source src={media.src} type="video/mp4" />
      </video>
    );
  }

  return <Image src={media.src} alt={media.alt} width={media.width} height={media.height} unoptimized draggable={false} className={styles.portfolioMedia} />;
}

export default function Home() {
  const [activeFolder, setActiveFolder] = useState(null);
  const [selected, setSelected] = useState([]);
  const [positions, setPositions] = useState({});
  const [dragging, setDragging] = useState(null);
  const [marquee, setMarquee] = useState(null);
  const [preview, setPreview] = useState(null);
  const [windowMotion, setWindowMotion] = useState(null);
  const archiveRef = useRef(null);
  const folderRefs = useRef({});
  const gesture = useRef(null);
  const previewRef = useRef(null);
  const [previewPosition, setPreviewPosition] = useState(null);
  const titleRef = useRef(null);
  const motionTimer = useRef(null);
  const reduceMotion = useRef(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { reduceMotion.current = query.matches; };
    update(); query.addEventListener("change", update);
    return () => { query.removeEventListener("change", update); clearTimeout(motionTimer.current); };
  }, []);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const bounds = () => archiveRef.current.getBoundingClientRect();
  const locate = (folder) => {
    const rect = folderRefs.current[folder].getBoundingClientRect();
    const parent = bounds();
    return { x: rect.left - parent.left, y: rect.top - parent.top, width: rect.width, height: rect.height };
  };
  const openFolder = (folder) => {
    const origin = locate(folder);
    setActiveFolder(folder);
    setSelected([]);
    if (!reduceMotion.current) {
      setWindowMotion({ folder, origin, phase: "opening" });
      clearTimeout(motionTimer.current);
      motionTimer.current = setTimeout(() => setWindowMotion(null), 480);
    }
  };
  const closeFolder = () => {
    if (reduceMotion.current || !windowMotion && !activeFolder) { setActiveFolder(null); return; }
    const origin = locate(activeFolder);
    setWindowMotion({ folder: activeFolder, origin, phase: "closing" });
    clearTimeout(motionTimer.current);
    motionTimer.current = setTimeout(() => { setActiveFolder(null); setWindowMotion(null); }, 360);
  };
  const onFolderDown = (event, folder) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const group = selected.includes(folder) ? selected : [folder];
    const initial = Object.fromEntries(group.map(item => [item, locate(item)]));
    gesture.current = { kind: "folder", folder, group, initial, x: event.clientX, y: event.clientY, moved: false, lastX: event.clientX };
    if (!selected.includes(folder)) setSelected([folder]);
  };
  const onFolderMove = (event) => {
    const current = gesture.current;
    if ((!current || current.kind !== "folder") && event.pointerType === "mouse" && !reduceMotion.current) {
      const rect = event.currentTarget.getBoundingClientRect();
      const tilt = clamp(((event.clientX - rect.left) / rect.width - .5) * 6, -3, 3);
      event.currentTarget.style.setProperty("--folder-tilt", `${tilt}deg`);
    }
    if (!current || current.kind !== "folder") return;
    const dx = event.clientX - current.x, dy = event.clientY - current.y;
    if (!current.moved && Math.hypot(dx, dy) < 6) return;
    current.moved = true;
    const parent = bounds();
    const minDx = Math.max(...current.group.map(item => -current.initial[item].x));
    const maxDx = Math.min(...current.group.map(item => parent.width - current.initial[item].width - current.initial[item].x));
    const minDy = Math.max(...current.group.map(item => -current.initial[item].y));
    const maxDy = Math.min(...current.group.map(item => parent.height - current.initial[item].height - current.initial[item].y));
    const x = clamp(dx, minDx, maxDx), y = clamp(dy, minDy, maxDy);
    setPositions(previous => ({ ...previous, ...Object.fromEntries(current.group.map(item => [item, { x: current.initial[item].x + x, y: current.initial[item].y + y }])) }));
    setDragging({ group: current.group, tilt: clamp((event.clientX - current.lastX) * .35, -4, 4) });
    current.lastX = event.clientX;
  };
  const onFolderUp = (event) => {
    const current = gesture.current;
    if (!current || current.kind !== "folder") return;
    gesture.current = null;
    setDragging(null);
    if (!current.moved) openFolder(current.folder);
  };
  const onDesktopDown = (event) => {
    if (event.button !== 0 || event.target !== event.currentTarget) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const rect = bounds();
    gesture.current = { kind: "marquee", x: event.clientX - rect.left, y: event.clientY - rect.top };
    setSelected([]);
  };
  const onDesktopMove = (event) => {
    if (gesture.current?.kind !== "marquee") return;
    const rect = bounds(), start = gesture.current;
    const x = clamp(event.clientX - rect.left, 0, rect.width), y = clamp(event.clientY - rect.top, 0, rect.height);
    const box = { left: Math.min(start.x, x), top: Math.min(start.y, y), width: Math.abs(x-start.x), height: Math.abs(y-start.y) };
    setMarquee(box);
    setSelected(folders.filter(folder => {
      const item = locate(folder);
      return item.x < box.left + box.width && item.x + item.width > box.left && item.y < box.top + box.height && item.y + item.height > box.top;
    }));
  };
  const onDesktopUp = () => { if (gesture.current?.kind === "marquee") { gesture.current = null; setMarquee(null); } };
  const positionPreview = (event) => {
    const row = event.currentTarget.closest("[data-project-row]");
    if (!row || event.pointerType === "touch") { setPreviewPosition(null); return; }
    const rect = row.getBoundingClientRect();
    const width = 170, height = 120, gap = 18, edge = 12;
    const x = clamp(event.clientX + 24, edge, window.innerWidth - width - edge);
    const candidates = [
      { left: x, top: rect.bottom + gap },
      { left: x, top: rect.top - height - gap },
    ];
    const available = candidates.find(item => item.top >= edge && item.top + height <= window.innerHeight - edge);
    setPreviewPosition(available || null);
  };
  const onPointerMotion = (event) => {
    if (titleRef.current && !reduceMotion.current && event.pointerType === "mouse") {
      titleRef.current.style.setProperty("--parallax-x", `${((event.clientX / window.innerWidth) - .5) * 8}px`);
      titleRef.current.style.setProperty("--parallax-y", `${((event.clientY / window.innerHeight) - .5) * 6}px`);
    }

  };
  const [activeProject, setActiveProject] = useState(null);
  const selectedProject = activeProject ? projects[activeProject] : null;
  const selectedMedia = selectedProject?.media ?? (selectedProject?.image ? [{
    type: "image",
    src: selectedProject.image,
    width: selectedProject.imageWidth,
    height: selectedProject.imageHeight,
    alt: selectedProject.imageAlt,
  }] : []);
  return (
    <main ref={archiveRef} className={styles.archive} onPointerMove={onPointerMotion}>
      <header className={styles.header}>
        <div className={styles.name}><p>WON JIYEON</p><p>Based in Seoul, KR</p></div>

        <div className={styles.profile}>
          <p>Hongik University</p>
          <p>Visual Communication Design</p>
        </div>

        <address className={styles.contact}>
          <p>Contact</p>
          <p><a href="mailto:jiyeon.won@icloud.com" aria-label="jiyeon.won@icloud.com으로 메일 보내기">jiyeon.won@icloud.com</a></p>
        </address>
      </header>

      <section className={`${styles.folderGrid} ${activeFolder ? styles.folderGridHidden : ""}`} aria-label="Project folders" onPointerDown={onDesktopDown} onPointerMove={onDesktopMove} onPointerUp={onDesktopUp} onPointerCancel={onDesktopUp}>
        {marquee && <div className={styles.marquee} style={{ left: marquee.left, top: marquee.top, width: marquee.width, height: marquee.height }} />}
        {folders.map((folder) => (
          <div className={styles.folderSlot} key={folder}>
          <article ref={node => { folderRefs.current[folder] = node; }} className={`${styles.folder} ${selected.includes(folder) ? styles.selectedFolder : ""} ${dragging?.group.includes(folder) ? styles.draggedFolder : ""}`} style={positions[folder] ? { position: "fixed", left: positions[folder].x, top: positions[folder].y, transform: `rotate(${dragging?.group.includes(folder) ? dragging.tilt : 0}deg)` } : undefined} onPointerDown={event => onFolderDown(event, folder)} onPointerMove={onFolderMove} onPointerLeave={event => event.currentTarget.style.setProperty("--folder-tilt", "0deg")} onPointerUp={onFolderUp} onPointerCancel={() => { gesture.current = null; setDragging(null); }}>
            {(["INTERACTION"].includes(folder) || projects[folder]) && <button type="button" className={styles.folderHitArea} aria-label={`${folder} 폴더 열기`} onClick={event => { if (event.detail === 0) openFolder(folder); }} />}
            <div className={styles.folderArtwork}>
            <Image
              className={styles.folderIcon}
              src="/folder.png"
              alt=""
              width={736}
              height={736}
              priority
              draggable={false}
            />
            </div>
            <p className={styles.folderLabel}>{folder}</p>
          </article>
          </div>
        ))}
      </section>
      {activeFolder && (selectedProject ? (
        <section className={styles.detailWindow} aria-label={`${selectedProject.name} 상세 작업`}>
          <div className={styles.windowBar}>
            <p>Archive / {activeProject}</p>
            <button type="button" aria-label={`${selectedProject.name} 상세 작업 닫기`} onClick={() => setActiveProject(null)}>[ X ]</button>
          </div>
          <div className={styles.detailLayout}>
          <aside className={styles.detailDescription}>
            <div className={styles.detailContent}>
            <div className={styles.detailSummary}>
            <h1>{selectedProject.name}</h1>
            <p className={styles.detailSubtitle}>
              {Array.isArray(selectedProject.subtitle) ? selectedProject.subtitle.map((line) => (
                <span className={styles.detailSubtitleLine} key={line}>{line}</span>
              )) : selectedProject.subtitle}
            </p>
            <dl className={styles.detailFacts}>
              <div><dt>Category</dt><dd>{selectedProject.category}</dd></div>
              <div><dt>Type</dt><dd>{selectedProject.type}</dd></div>
              <div><dt>Date</dt><dd>{selectedProject.date}</dd></div>
            </dl>
            </div>
            </div>
            <div className={styles.detailBody}>
            <p className={`${styles.detailCopy} ${selectedProject.compactDescription ? styles.detailCopyCompact : ""} ${selectedProject.joinDescriptionOnMobile ? styles.detailCopyJoinMobile : ""}`}>
              {typeof selectedProject.description === "string" ? selectedProject.description : (
                <>
                  {selectedProject.description.opening && (selectedProject.mobileOpening ? (
                    <>
                      <span className={`${styles.detailSentence} ${styles.detailOpeningDesktop}`}>{selectedProject.description.opening}</span>
                      <span className={styles.detailOpeningMobile}>
                        {selectedProject.mobileOpening.map((line) => <span key={line}>{line}</span>)}
                      </span>
                    </>
                  ) : <span className={styles.detailSentence}>{selectedProject.description.opening}</span>)}
                  {selectedProject.description.body && (selectedProject.mobileBody ? (
                    <>
                      <span className={styles.detailBodyDesktop}>{selectedProject.description.body}</span>
                      <span className={styles.detailBodyMobile}>
                        {selectedProject.mobileBody.map((line) => <span key={line}>{line}</span>)}
                      </span>
                    </>
                  ) : <span>{selectedProject.description.body}</span>)}
                  {selectedProject.description.closing && <span className={styles.detailSentence}>{selectedProject.description.closing}</span>}
                </>
              )}
            </p>
            </div>
          </aside>
          <div
            className={`${styles.portfolioViewer} ${selectedProject.darkMedia ? styles.portfolioViewerDark : ""}`}
            tabIndex={0} role="region" aria-label={`${selectedProject.name} 작업 이미지 영역`}
          >
            <div className={`${styles.portfolioMediaStack} ${selectedProject.darkMedia ? styles.portfolioMediaStackDark : ""}`}>
              {selectedMedia.map((media) => <ProjectMedia media={media} key={media.src} />)}
            </div>
          </div>
          </div>
        </section>
      ) : (
        <section className={styles.projectWindow} aria-label={`Archive / ${activeFolder}`}>
          <div className={styles.windowBar}>
            <h1>Archive / {activeFolder}</h1>
            <button type="button" aria-label={`${activeFolder} 폴더 닫기`} onClick={closeFolder}>[ X ]</button>
          </div>
          <aside className={styles.sidebar}>
            <div className={styles.sidebarFolder}>
              <Image src="/folder.png" alt="" width={736} height={736} />
              <p className={styles.folderLabel}>{activeFolder}</p>
            </div>
            <p className={styles.projectCount}>{projects[activeFolder] ? "01" : "00"} projects</p>
          </aside>
          <div className={styles.projectContent}>
            <h2>select a project</h2>
            <div className={styles.projectColumns} aria-hidden="true">
              <span /><span>Name</span><span>Type</span><span>Date</span><span />
            </div>
            {projects[activeFolder] && <button type="button" className={styles.projectRow} data-project-row onPointerEnter={event => { setPreview(activeFolder); positionPreview(event); }} onPointerMove={positionPreview} onPointerLeave={() => { setPreview(null); setPreviewPosition(null); }} onFocus={() => setPreview(activeFolder)} onBlur={() => { setPreview(null); setPreviewPosition(null); }} onClick={() => setActiveProject(activeFolder)} aria-label={`${projects[activeFolder].name} 상세 작업 열기`}>
              <span>01</span><span>{projects[activeFolder].name}</span><span>{projects[activeFolder].type}</span><span>{projects[activeFolder].year}</span><span aria-hidden="true">→</span>
            </button>}
          </div>
        </section>
      ))}
      {preview && previewPosition && activeFolder && !activeProject && <div ref={previewRef} className={styles.cursorPreview} style={{ left: previewPosition.left, top: previewPosition.top }} aria-hidden="true"><Image src={projects[preview].image || (preview === "EDITORIAL DESIGN" ? "/musicbook_image.png" : "/cursor-chrome.png")} alt="" width={170} height={120} unoptimized /></div>}
      {windowMotion && <div className={`${styles.windowTransition} ${windowMotion.phase === "closing" ? styles.windowClosing : ""}`} style={{ "--origin-x": `${windowMotion.origin.x}px`, "--origin-y": `${windowMotion.origin.y}px`, "--origin-w": `${windowMotion.origin.width}px`, "--origin-h": `${windowMotion.origin.height}px` }} aria-hidden="true" />}

      {!selectedProject && <p ref={titleRef} className={styles.archiveTitle}>Archive</p>}
    </main>
  );
}
