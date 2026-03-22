import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Upload,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Undo2,
  Redo2,
  Smartphone,
  Wand2,
} from "lucide-react";
import Header from "./components/Header";
import PreviewPanel from "./components/PreviewPanel";
import RightPanel from "./components/RightPanel";
import * as customizerUtils from "./utils/customizerUtils.jsx";

const DEFAULT_MODEL =
  customizerUtils.DEFAULT_MODEL || {
    frameWidth: 420,
    frameHeight: 860,
    printX: 0,
    printY: 0,
    printWidth: 420,
    printHeight: 860,
    templateUrl: "",
  };

const DEFAULT_CATALOG =
  customizerUtils.DEFAULT_CATALOG || {
    iPhone: {
      "iPhone 16 Pro Max": { ...DEFAULT_MODEL },
    },
  };

const DEFAULT_FONT_LIBRARY = [
  { id: "inter", name: "Inter", family: "Inter", source: "system" },
  { id: "poppins", name: "Poppins", family: "Poppins", source: "system" },
  { id: "montserrat", name: "Montserrat", family: "Montserrat", source: "system" },
  { id: "bebas-neue", name: "Bebas Neue", family: "Bebas Neue", source: "system" },
  { id: "playfair-display", name: "Playfair Display", family: "Playfair Display", source: "system" },
  { id: "oswald", name: "Oswald", family: "Oswald", source: "system" },
  { id: "raleway", name: "Raleway", family: "Raleway", source: "system" },
  { id: "merriweather", name: "Merriweather", family: "Merriweather", source: "system" },
  { id: "arial", name: "Arial", family: "Arial", source: "system" },
  { id: "georgia", name: "Georgia", family: "Georgia", source: "system" },
  { id: "verdana", name: "Verdana", family: "Verdana", source: "system" },
  { id: "courier-new", name: "Courier New", family: "Courier New", source: "system" },
];

function normalizeFontLibrary(fonts) {
  if (!Array.isArray(fonts) || !fonts.length) return DEFAULT_FONT_LIBRARY;

  return fonts.map((font, index) => {
    if (typeof font === "string") {
      return {
        id: `legacy-${index}-${font.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        name: font,
        family: font,
        source: "system",
      };
    }

    return {
      id: font.id || `font-${index}-${(font.name || font.family || "custom").toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      name: font.name || font.family || `Font ${index + 1}`,
      family: font.family || font.name || `Font ${index + 1}`,
      source: font.source || "system",
      fileName: font.fileName || "",
      dataUrl: font.dataUrl || "",
      format: font.format || "truetype",
    };
  });
}

const DEFAULT_STICKERS =
  customizerUtils.DEFAULT_STICKERS || ["⭐", "🔥", "❤️", "👑", "⚡", "🎯"];

const FILTERS =
  customizerUtils.FILTERS || [
    { id: "none", label: "Bez filtera", css: "none" },
    { id: "grayscale", label: "Crno-bijelo", css: "grayscale(1)" },
    { id: "sepia", label: "Sepia", css: "sepia(1)" },
    { id: "contrast", label: "Kontrast", css: "contrast(1.2)" },
  ];

const normalizeCatalog =
  customizerUtils.normalizeCatalog ||
  ((catalog) => {
    if (!catalog || typeof catalog !== "object") return DEFAULT_CATALOG;
    return catalog;
  });

const normalizeModel =
  customizerUtils.normalizeModel ||
  ((model) => ({
    ...DEFAULT_MODEL,
    ...(model || {}),
  }));

const getFitState =
  customizerUtils.getFitState ||
  ((imgWidth, imgHeight, rect) => {
    const scale = Math.max(rect.width / imgWidth, rect.height / imgHeight);
    const width = imgWidth * scale;
    const height = imgHeight * scale;
    return {
      x: rect.x + (rect.width - width) / 2,
      y: rect.y + (rect.height - height) / 2,
      scale,
      baseFitScale: scale,
    };
  });

const clamp =
  customizerUtils.clamp ||
  ((value, min, max) => Math.min(max, Math.max(min, value)));

const uid =
  customizerUtils.uid ||
  (() => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`);

const runSanityChecks = customizerUtils.runSanityChecks || (() => {});

function getInitialCatalog() {
  try {
    const saved = localStorage.getItem("larez-premium-katalog");
    if (saved) return normalizeCatalog(JSON.parse(saved));
  } catch {}
  return normalizeCatalog(DEFAULT_CATALOG);
}

function getInitialFonts() {
  try {
    const saved = JSON.parse(localStorage.getItem("larez-admin-fonts") || "null");
    return normalizeFontLibrary(saved);
  } catch {
    return DEFAULT_FONT_LIBRARY;
  }
}

function getInitialStickers() {
  try {
    const saved = JSON.parse(localStorage.getItem("larez-admin-stickers") || "null");
    return Array.isArray(saved) && saved.length ? saved : DEFAULT_STICKERS;
  } catch {
    return DEFAULT_STICKERS;
  }
}

runSanityChecks();

export default function LarezPremiumCustomizer() {
  const imageDragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
  });

  const layerDragRef = useRef({
    active: false,
    id: null,
    type: null,
    startX: 0,
    startY: 0,
    baseX: 0,
    baseY: 0,
  });

  const historyRef = useRef([]);
  const redoRef = useRef([]);

  const [catalog, setCatalog] = useState(getInitialCatalog);
  const [fontLibrary, setFontLibrary] = useState(getInitialFonts);
  const [stickerOptions, setStickerOptions] = useState(getInitialStickers);

  const [isAdminMode, setIsAdminMode] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState("iPhone");
  const [selectedModel, setSelectedModel] = useState("iPhone 16 Pro Max");
  const [newBrandName, setNewBrandName] = useState("");
  const [newModelName, setNewModelName] = useState("");
  const [editBrandName, setEditBrandName] = useState("");
  const [editModelName, setEditModelName] = useState("");
  const [newFontName, setNewFontName] = useState("");
  const [newStickerValue, setNewStickerValue] = useState("");

  const [activeStep, setActiveStep] = useState("product");
  const [activeEffectsTab, setActiveEffectsTab] = useState("text");
  const [activeTextId, setActiveTextId] = useState(null);
  const [activeStickerId, setActiveStickerId] = useState(null);
  const [activeSelectionType, setActiveSelectionType] = useState(null);

  const [textInput, setTextInput] = useState("");
  const [textFont, setTextFont] = useState("Inter");
  const [textColor, setTextColor] = useState("#000000");
  const [textSize, setTextSize] = useState(28);
  const [note, setNote] = useState("");
  const [filterId, setFilterId] = useState("none");

  const [userImage, setUserImage] = useState(null);
  const [solidMaskImage, setSolidMaskImage] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [textItems, setTextItems] = useState([]);
  const [stickers, setStickers] = useState([]);

  const [imgState, setImgState] = useState({
    x: 0,
    y: 0,
    scale: 1,
    rotation: 0,
    baseFitScale: 1,
    naturalWidth: 0,
    naturalHeight: 0,
  });

  const brandOptions = useMemo(() => Object.keys(catalog || {}), [catalog]);

  const modelOptions = useMemo(
    () => Object.keys(catalog?.[selectedBrand] || {}),
    [catalog, selectedBrand]
  );

  useEffect(() => {
    setEditBrandName(selectedBrand || "");
  }, [selectedBrand]);

  useEffect(() => {
    setEditModelName(selectedModel || "");
  }, [selectedModel]);

  const currentModel =
    catalog?.[selectedBrand]?.[selectedModel] || DEFAULT_MODEL;

  const activeText =
    textItems.find((item) => item.id === activeTextId) || null;

  const activeSticker =
    stickers.find((item) => item.id === activeStickerId) || null;

  const currentFilter =
    FILTERS.find((item) => item.id === filterId) || FILTERS[0];

  const printRect = useMemo(
    () => ({
      x: currentModel.printX || 0,
      y: currentModel.printY || 0,
      width: currentModel.printWidth || currentModel.frameWidth,
      height: currentModel.printHeight || currentModel.frameHeight,
    }),
    [currentModel]
  );

  const previewScale = useMemo(() => {
    const targetHeight = 760;
    return Math.min(1.15, Math.max(0.8, targetHeight / currentModel.frameHeight));
  }, [currentModel.frameHeight]);

  const customFontCss = useMemo(() => {
    return fontLibrary
      .filter((font) => font.source === "upload" && font.dataUrl)
      .map(
        (font) =>
          `@font-face { font-family: "${font.family}"; src: url("${font.dataUrl}") format("${font.format || "truetype"}"); font-display: swap; }`
      )
      .join("\n");
  }, [fontLibrary]);

  useEffect(() => {
    if (!catalog[selectedBrand]) {
      const firstBrand = Object.keys(catalog)[0];
      if (firstBrand) setSelectedBrand(firstBrand);
      return;
    }

    if (!catalog[selectedBrand]?.[selectedModel]) {
      const firstModel = Object.keys(catalog[selectedBrand] || {})[0];
      setSelectedModel(firstModel || "");
    }
  }, [catalog, selectedBrand, selectedModel]);

  useEffect(() => {
    try {
      localStorage.setItem("larez-premium-katalog", JSON.stringify(catalog));
      localStorage.setItem("larez-admin-fonts", JSON.stringify(fontLibrary));
      localStorage.setItem("larez-admin-stickers", JSON.stringify(stickerOptions));
    } catch {}
  }, [catalog, fontLibrary, stickerOptions]);

  useEffect(() => {
    setUserImage(null);
    setTextItems([]);
    setStickers([]);
    setActiveTextId(null);
    setActiveStickerId(null);
    setActiveSelectionType(null);
    setTextInput("");
    setTextFont("Inter");
    setTextColor("#000000");
    setTextSize(28);
    setFilterId("none");
    setNote("");
    setImgState({
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      baseFitScale: 1,
      naturalWidth: 0,
      naturalHeight: 0,
    });
    historyRef.current = [];
    redoRef.current = [];
  }, [selectedBrand, selectedModel]);

  useEffect(() => {
    if (!userImage) return;

    const img = new Image();
    img.onload = () => {
      const fitState = getFitState(img.width, img.height, printRect);
      setImgState({
        x: fitState.x,
        y: fitState.y,
        scale: fitState.scale,
        rotation: 0,
        baseFitScale: fitState.baseFitScale,
        naturalWidth: img.width,
        naturalHeight: img.height,
      });
    };
    img.src = userImage;
  }, [userImage, printRect]);

  useEffect(() => {
    if (!currentModel.templateUrl) {
      setSolidMaskImage("");
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          setSolidMaskImage(currentModel.templateUrl);
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const alpha = data[i + 3];
          if (alpha > 8) {
            data[i] = 255;
            data[i + 1] = 255;
            data[i + 2] = 255;
            data[i + 3] = 255;
          } else {
            data[i] = 0;
            data[i + 1] = 0;
            data[i + 2] = 0;
            data[i + 3] = 0;
          }
        }

        ctx.putImageData(imageData, 0, 0);
        setSolidMaskImage(canvas.toDataURL("image/png"));
      } catch {
        setSolidMaskImage(currentModel.templateUrl);
      }
    };

    img.src = currentModel.templateUrl;
  }, [currentModel.templateUrl]);

  function snapshotState() {
    return {
      imgState: { ...imgState },
      textItems: JSON.parse(JSON.stringify(textItems)),
      stickers: JSON.parse(JSON.stringify(stickers)),
      filterId,
    };
  }

  function pushHistory() {
    historyRef.current.push(snapshotState());
    if (historyRef.current.length > 40) historyRef.current.shift();
    redoRef.current = [];
  }

  function restoreState(state) {
    setImgState(state.imgState);
    setTextItems(state.textItems);
    setStickers(state.stickers);
    setFilterId(state.filterId);
  }

  function undoAction() {
    const prev = historyRef.current.pop();
    if (!prev) return;
    redoRef.current.push(snapshotState());
    restoreState(prev);
    setActiveSelectionType(null);
    setActiveTextId(null);
    setActiveStickerId(null);
  }

  function redoAction() {
    const next = redoRef.current.pop();
    if (!next) return;
    historyRef.current.push(snapshotState());
    restoreState(next);
    setActiveSelectionType(null);
    setActiveTextId(null);
    setActiveStickerId(null);
  }

  function onUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      pushHistory();
      setUserImage(String(reader.result));
      setActiveSelectionType("image");
      setActiveTextId(null);
      setActiveStickerId(null);
      setActiveStep("upload");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function onAdminTemplateUpload(e) {
    const file = e.target.files?.[0];
    if (!file || !selectedBrand || !selectedModel) return;

    if (!file.type.includes("png")) {
      alert("Prazna maskica mora biti PNG.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result);
      const img = new Image();

      img.onload = () => {
        const nextFrameHeight = 720;
        const nextFrameWidth = Math.max(
          260,
          Math.round((img.width / img.height) * nextFrameHeight)
        );

        setCatalog((prev) => ({
          ...prev,
          [selectedBrand]: {
            ...(prev[selectedBrand] || {}),
            [selectedModel]: normalizeModel({
              ...(prev[selectedBrand]?.[selectedModel] || DEFAULT_MODEL),
              templateUrl: result,
              frameWidth: nextFrameWidth,
              frameHeight: nextFrameHeight,
              printX: 0,
              printY: 0,
              printWidth: nextFrameWidth,
              printHeight: nextFrameHeight,
            }),
          },
        }));
      };

      img.src = result;
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function zoomBy(multiplier) {
    setImgState((s) => {
      if (!s.naturalWidth || !s.naturalHeight) return s;

      const nextScale = clamp(
        s.scale * multiplier,
        s.baseFitScale * 0.25,
        s.baseFitScale * 4
      );

      const currentWidth = s.naturalWidth * s.scale;
      const currentHeight = s.naturalHeight * s.scale;
      const centerX = s.x + currentWidth / 2;
      const centerY = s.y + currentHeight / 2;
      const nextWidth = s.naturalWidth * nextScale;
      const nextHeight = s.naturalHeight * nextScale;

      return {
        ...s,
        scale: nextScale,
        x: centerX - nextWidth / 2,
        y: centerY - nextHeight / 2,
      };
    });
  }

  function rotateImage(amount) {
    pushHistory();
    setImgState((s) => ({
      ...s,
      rotation: Number((s.rotation + amount).toFixed(1)),
    }));
  }

  function resetImage() {
    if (!imgState.naturalWidth || !imgState.naturalHeight) return;
    pushHistory();
    const fitState = getFitState(
      imgState.naturalWidth,
      imgState.naturalHeight,
      printRect
    );

    setImgState((s) => ({
      ...s,
      x: fitState.x,
      y: fitState.y,
      scale: fitState.scale,
      baseFitScale: fitState.baseFitScale,
      rotation: 0,
    }));
  }

  function selectImage() {
    if (!userImage) return;
    setActiveSelectionType("image");
    setActiveTextId(null);
    setActiveStickerId(null);
  }

  function selectText(id) {
    setActiveSelectionType("text");
    setActiveStickerId(null);
    setActiveTextId(id);
  }

  function selectSticker(id) {
    setActiveSelectionType("sticker");
    setActiveTextId(null);
    setActiveStickerId(id);
  }

  function resizeActiveLayer(direction) {
    if (activeSelectionType === "text" && activeText) {
      pushHistory();
      const nextSize = clamp(activeText.fontSize + direction * 4, 12, 180);
      setTextSize(nextSize);
      updateActiveText({ fontSize: nextSize });
      return;
    }

    if (activeSelectionType === "sticker" && activeSticker) {
      pushHistory();
      setStickers((prev) =>
        prev.map((item) =>
          item.id === activeSticker.id
            ? { ...item, size: clamp(item.size + direction * 4, 16, 160) }
            : item
        )
      );
      return;
    }

    if (userImage) {
      pushHistory();
      zoomBy(direction > 0 ? 1.08 : 0.92);
    }
  }

  function rotateActiveLayer(amount) {
    if (activeSelectionType === "text" && activeText) {
      pushHistory();
      updateActiveText({ rotation: Number(((activeText.rotation || 0) + amount).toFixed(1)) });
      return;
    }

    if (activeSelectionType === "sticker" && activeSticker) {
      pushHistory();
      setStickers((prev) =>
        prev.map((item) =>
          item.id === activeSticker.id
            ? { ...item, rotation: Number(((item.rotation || 0) + amount).toFixed(1)) }
            : item
        )
      );
      return;
    }

    if (userImage) {
      rotateImage(amount);
    }
  }

  function removeActiveSelection() {
    if (activeSelectionType === "text") {
      removeActiveText();
      return;
    }

    if (activeSelectionType === "sticker" && activeStickerId) {
      pushHistory();
      setStickers((prev) => prev.filter((item) => item.id !== activeStickerId));
      setActiveStickerId(null);
      setActiveSelectionType(null);
      return;
    }

    if (activeSelectionType === "image" && userImage) {
      pushHistory();
      setUserImage(null);
      setActiveSelectionType(null);
      setImgState({
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        baseFitScale: 1,
        naturalWidth: 0,
        naturalHeight: 0,
      });
    }
  }

  function onImagePointerDown(e) {
    if (!userImage) return;

    selectImage();

    imageDragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: imgState.x,
      baseY: imgState.y,
    };

    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function onImagePointerMove(e) {
    if (!imageDragRef.current.active) return;

    const dx = e.clientX - imageDragRef.current.startX;
    const dy = e.clientY - imageDragRef.current.startY;

    setImgState((s) => ({
      ...s,
      x: imageDragRef.current.baseX + dx,
      y: imageDragRef.current.baseY + dy,
    }));
  }

  function onImagePointerUp() {
    imageDragRef.current.active = false;
  }

  function addTextLayer() {
    const value = textInput.trim();
    if (!value) return;

    pushHistory();

    const id = uid();
    const newItem = {
      id,
      text: value,
      x: currentModel.frameWidth * 0.12,
      y: currentModel.frameHeight * 0.16,
      fontFamily: textFont,
      color: textColor,
      fontSize: textSize,
      rotation: 0,
      fontWeight: 700,
      fontStyle: "normal",
      textAlign: "center",
    };

    setTextItems((prev) => [...prev, newItem]);
    setActiveTextId(id);
    setActiveStickerId(null);
    setActiveSelectionType("text");
    setActiveEffectsTab("text");
  }

  function updateActiveText(patch) {
    if (!activeTextId) return;
    setTextItems((prev) =>
      prev.map((item) =>
        item.id === activeTextId ? { ...item, ...patch } : item
      )
    );
  }

  function removeActiveText() {
    if (!activeTextId) return;
    pushHistory();
    setTextItems((prev) => prev.filter((item) => item.id !== activeTextId));
    setActiveTextId(null);
    if (activeSelectionType === "text") setActiveSelectionType(null);
  }

  function syncEditorFromText(item) {
    if (!item) return;
    setTextInput(item.text || "");
    setTextFont(item.fontFamily || "Inter");
    setTextColor(item.color || "#000000");
    setTextSize(item.fontSize || 28);
  }

  function startLayerDrag(e, id, type) {
    const source =
      type === "sticker"
        ? stickers.find((s) => s.id === id)
        : textItems.find((t) => t.id === id);

    if (!source) return;

    if (type === "sticker") {
      selectSticker(id);
    } else {
      selectText(id);
    }

    layerDragRef.current = {
      active: true,
      id,
      type,
      startX: e.clientX,
      startY: e.clientY,
      baseX: source.x,
      baseY: source.y,
    };

    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function onLayerPointerMove(e) {
    if (!layerDragRef.current.active || !layerDragRef.current.id) return;

    const dx = e.clientX - layerDragRef.current.startX;
    const dy = e.clientY - layerDragRef.current.startY;

    if (layerDragRef.current.type === "sticker") {
      setStickers((prev) =>
        prev.map((item) =>
          item.id === layerDragRef.current.id
            ? {
                ...item,
                x: clamp(
                  layerDragRef.current.baseX + dx,
                  0,
                  Math.max(0, currentModel.frameWidth - item.size)
                ),
                y: clamp(
                  layerDragRef.current.baseY + dy,
                  0,
                  Math.max(0, currentModel.frameHeight - item.size)
                ),
              }
            : item
        )
      );
      return;
    }

    setTextItems((prev) =>
      prev.map((item) => {
        if (item.id !== layerDragRef.current.id) return item;

        const estimatedWidth = Math.max(80, item.text.length * item.fontSize * 0.58);
        const estimatedHeight = Math.max(item.fontSize * 1.3, 40);

        return {
          ...item,
          x: clamp(
            layerDragRef.current.baseX + dx,
            0,
            Math.max(0, currentModel.frameWidth - estimatedWidth)
          ),
          y: clamp(
            layerDragRef.current.baseY + dy,
            0,
            Math.max(0, currentModel.frameHeight - estimatedHeight)
          ),
        };
      })
    );
  }

  function onLayerPointerUp() {
    layerDragRef.current.active = false;
    layerDragRef.current.id = null;
    layerDragRef.current.type = null;
  }

  function addSticker(sticker) {
    pushHistory();
    const stickerId = uid();
    setStickers((prev) => [
      ...prev,
      {
        id: stickerId,
        content: sticker,
        x: currentModel.frameWidth * 0.18,
        y: currentModel.frameHeight * 0.22,
        size: 44,
        rotation: 0,
      },
    ]);
    setActiveTextId(null);
    setActiveStickerId(stickerId);
    setActiveSelectionType("sticker");
  }

  function removeLastSticker() {
    if (!stickers.length) return;
    pushHistory();
    setStickers((prev) => prev.slice(0, -1));
    if (activeSelectionType === "sticker") {
      setActiveStickerId(null);
      setActiveSelectionType(null);
    }
  }

  function applyFilter(id) {
    pushHistory();
    setFilterId(id);
  }

  function addBrand() {
    const name = newBrandName.trim();
    if (!name) return;

    setCatalog((prev) => (prev[name] ? prev : { ...prev, [name]: {} }));
    setSelectedBrand(name);
    setSelectedModel("");
    setNewBrandName("");
  }

  function addModel() {
    const name = newModelName.trim();
    if (!name || !selectedBrand) return;

    setCatalog((prev) => ({
      ...prev,
      [selectedBrand]: {
        ...(prev[selectedBrand] || {}),
        [name]: { ...DEFAULT_MODEL },
      },
    }));

    setSelectedModel(name);
    setNewModelName("");
  }

  function renameSelectedBrand() {
    const nextName = editBrandName.trim();
    if (!selectedBrand || !nextName || nextName === selectedBrand) return;

    setCatalog((prev) => {
      if (prev[nextName]) return prev;
      const next = { ...prev };
      next[nextName] = { ...(prev[selectedBrand] || {}) };
      delete next[selectedBrand];
      return next;
    });
    setSelectedBrand(nextName);
  }

  function renameSelectedModel() {
    const nextName = editModelName.trim();
    if (!selectedBrand || !selectedModel || !nextName || nextName === selectedModel) return;

    setCatalog((prev) => {
      const brandModels = { ...(prev[selectedBrand] || {}) };
      if (brandModels[nextName]) return prev;
      brandModels[nextName] = { ...(brandModels[selectedModel] || DEFAULT_MODEL) };
      delete brandModels[selectedModel];
      return {
        ...prev,
        [selectedBrand]: brandModels,
      };
    });
    setSelectedModel(nextName);
  }

  function deleteCurrentBrand() {
    if (!selectedBrand) return;

    setCatalog((prev) => {
      const next = { ...prev };
      delete next[selectedBrand];
      return next;
    });
  }

  function deleteCurrentModel() {
    if (!selectedBrand || !selectedModel) return;

    setCatalog((prev) => {
      const nextBrand = { ...(prev[selectedBrand] || {}) };
      delete nextBrand[selectedModel];
      return { ...prev, [selectedBrand]: nextBrand };
    });
  }

  function saveAdminSetup() {
    try {
      localStorage.setItem("larez-premium-katalog", JSON.stringify(catalog));
      localStorage.setItem("larez-admin-fonts", JSON.stringify(fontLibrary));
      localStorage.setItem("larez-admin-stickers", JSON.stringify(stickerOptions));
      alert("Admin postavke su spremljene.");
    } catch {
      alert("Spremanje nije uspjelo.");
    }
  }

  function clearDesign() {
    pushHistory();
    setUserImage(null);
    setTextItems([]);
    setStickers([]);
    setActiveTextId(null);
    setImgState({
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      baseFitScale: 1,
      naturalWidth: 0,
      naturalHeight: 0,
    });
  }

  function addToCart() {
    const next = {
      id: uid(),
      brand: selectedBrand,
      model: selectedModel,
      preview: userImage,
      note,
      filterId,
      texts: textItems,
      stickers,
    };

    setCartItems((prev) => [...prev, next]);
    alert(`${selectedBrand} / ${selectedModel} dodano u košaricu.`);
  }

  function addAdminFont() {
    const value = newFontName.trim();
    if (!value) return;

    const normalized = value.replace(/\s+/g, " ").trim();
    const exists = fontLibrary.some(
      (font) => font.family.toLowerCase() === normalized.toLowerCase()
    );
    if (exists) {
      setNewFontName("");
      return;
    }

    setFontLibrary((prev) => [
      ...prev,
      {
        id: `manual-${uid()}`,
        name: normalized,
        family: normalized,
        source: "system",
      },
    ]);
    setNewFontName("");
  }

  function onAdminFontUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const extension = (file.name.split(".").pop() || "ttf").toLowerCase();
    const formatMap = {
      ttf: "truetype",
      otf: "opentype",
      woff: "woff",
      woff2: "woff2",
    };

    if (!formatMap[extension]) {
      alert("Podržani font formati su TTF, OTF, WOFF i WOFF2.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const baseName = file.name.replace(/\.[^.]+$/, "").trim() || `Font ${fontLibrary.length + 1}`;
      const family = `${baseName}-${uid().slice(-6)}`;

      setFontLibrary((prev) => [
        ...prev,
        {
          id: `upload-${uid()}`,
          name: baseName,
          family,
          source: "upload",
          fileName: file.name,
          dataUrl: String(reader.result),
          format: formatMap[extension],
        },
      ]);
      setTextFont(family);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  function removeAdminFont(fontId) {
    const target = fontLibrary.find((font) => font.id === fontId);
    setFontLibrary((prev) => prev.filter((item) => item.id !== fontId));
    if (target && textFont === target.family) setTextFont("Inter");
  }

  function addAdminSticker() {
    const value = newStickerValue.trim();
    if (!value) return;
    setStickerOptions((prev) =>
      prev.includes(value) ? prev : [...prev, value]
    );
    setNewStickerValue("");
  }

  function removeAdminSticker(sticker) {
    setStickerOptions((prev) => prev.filter((item) => item !== sticker));
  }


  return (
    <main className="min-h-screen bg-[#f4f4f4] text-zinc-900">
      {customFontCss ? <style>{customFontCss}</style> : null}
      <Header />

      <div className="mx-auto max-w-[1700px] p-2 sm:p-4 lg:p-5">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[430px_minmax(0,1fr)] lg:items-start">
          <div className="order-2 lg:order-1 lg:sticky lg:top-5">
            <RightPanel
            activeStep={activeStep}
            setActiveStep={setActiveStep}
            activeEffectsTab={activeEffectsTab}
            setActiveEffectsTab={setActiveEffectsTab}
            selectedBrand={selectedBrand}
            selectedModel={selectedModel}
            brandOptions={brandOptions}
            modelOptions={modelOptions}
            setSelectedBrand={setSelectedBrand}
            setSelectedModel={setSelectedModel}
            onUpload={onUpload}
            userImage={userImage}
            resetImage={resetImage}
            textInput={textInput}
            setTextInput={setTextInput}
            textFont={textFont}
            setTextFont={setTextFont}
            textColor={textColor}
            setTextColor={setTextColor}
            textSize={textSize}
            setTextSize={setTextSize}
            addTextLayer={addTextLayer}
            activeText={activeText}
            updateActiveText={updateActiveText}
            removeActiveText={removeActiveText}
            stickerOptions={stickerOptions}
            addSticker={addSticker}
            removeLastSticker={removeLastSticker}
            filters={FILTERS}
            filterId={filterId}
            applyFilter={applyFilter}
            note={note}
            setNote={setNote}
            addToCart={addToCart}
            cartItems={cartItems}
            isAdminMode={isAdminMode}
            setIsAdminMode={setIsAdminMode}
            newBrandName={newBrandName}
            setNewBrandName={setNewBrandName}
            addBrand={addBrand}
            editBrandName={editBrandName}
            setEditBrandName={setEditBrandName}
            renameSelectedBrand={renameSelectedBrand}
            deleteCurrentBrand={deleteCurrentBrand}
            newModelName={newModelName}
            setNewModelName={setNewModelName}
            addModel={addModel}
            editModelName={editModelName}
            setEditModelName={setEditModelName}
            renameSelectedModel={renameSelectedModel}
            onAdminTemplateUpload={onAdminTemplateUpload}
            currentModel={currentModel}
            printRect={printRect}
            saveAdminSetup={saveAdminSetup}
            deleteCurrentModel={deleteCurrentModel}
            brandCount={brandOptions.length}
            modelCount={modelOptions.length}
            fontLibrary={fontLibrary}
            newFontName={newFontName}
            setNewFontName={setNewFontName}
            addAdminFont={addAdminFont}
            onAdminFontUpload={onAdminFontUpload}
            removeAdminFont={removeAdminFont}
            newStickerValue={newStickerValue}
            setNewStickerValue={setNewStickerValue}
            addAdminSticker={addAdminSticker}
            removeAdminSticker={removeAdminSticker}
          />
          </div>

          <div className="order-1 lg:order-2">
          <PreviewPanel
            selectedBrand={selectedBrand}
            selectedModel={selectedModel}
            currentModel={currentModel}
            previewScale={previewScale}
            userImage={userImage}
            solidMaskImage={solidMaskImage}
            imgState={imgState}
            currentFilter={currentFilter}
            textItems={textItems}
            stickers={stickers}
            activeTextId={activeTextId}
            activeStickerId={activeStickerId}
            activeSelectionType={activeSelectionType}
            onImagePointerDown={onImagePointerDown}
            onImagePointerMove={onImagePointerMove}
            onImagePointerUp={onImagePointerUp}
            onLayerPointerMove={onLayerPointerMove}
            onLayerPointerUp={onLayerPointerUp}
            startLayerDrag={startLayerDrag}
            selectText={selectText}
            selectSticker={selectSticker}
            selectImage={selectImage}
            syncEditorFromText={syncEditorFromText}
            resizeActiveLayer={resizeActiveLayer}
            rotateActiveLayer={rotateActiveLayer}
            undoAction={undoAction}
            redoAction={redoAction}
            removeActiveSelection={removeActiveSelection}
            addTextLayer={addTextLayer}
            clearDesign={clearDesign}
          />
          </div>

        </div>
      </div>
    </main>
  );
}